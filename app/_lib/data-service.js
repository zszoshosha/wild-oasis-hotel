import { eachDayOfInterval } from "date-fns";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import { unstable_cache } from "next/cache";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import { createClient } from "@/utils/supabase/server";

/////////////
// Public Supabase Client (لا يلمس الكوكيز لضمان استقرار الـ Build)
const supabaseUrl =
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_KEY;

const supabasePublic = createSupabaseClient(supabaseUrl, supabaseKey);

async function getSessionGuestId() {
  const cookieStore = await cookies();
  const token = await getToken({
    req: {
      cookies: Object.fromEntries(
        cookieStore.getAll().map((c) => [c.name, c.value]),
      ),
    },
    secret: process.env.NEXTAUTH_SECRET,
  });

  return token?.guestId;
}

/////////////
// GET - Public & Static Data (مع مفاهيم التخزين المؤقت الآمن)

// ✅ 1. getCabins: بيانات عامة مع كاش لمدة يوم
export const getCabins = unstable_cache(
  async function () {
    const { data, error } = await supabasePublic
      .from("cabins")
      .select("id, name, maxCapacity, regularPrice, discount, image")
      .order("name");

    if (error) {
      console.error(error);
      throw new Error("Cabins could not be loaded");
    }

    return data;
  },
  ["cabins-list"],
  { revalidate: 86400, tags: ["cabins"] },
);

// ✅ 2. getCabin: بدون كاش معقد وبدون أخطاء Build
export async function getCabin(id) {
  const { data, error } = await supabasePublic
    .from("cabins")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    notFound(); // توجيه لصفحة Not Found بدلاً من إرجاع null
  }

  return data;
}

export async function getCabinPrice(id) {
  const { data, error } = await supabasePublic
    .from("cabins")
    .select("regularPrice, discount")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
  }

  return data;
}

// ✅ 3. getSettings: مع كاش
export const getSettings = unstable_cache(
  async function () {
    const { data, error } = await supabasePublic
      .from("settings")
      .select("*")
      .single();

    if (error) {
      console.error(error);
      throw new Error("Settings could not be loaded");
    }

    return data;
  },
  ["hotel-settings"],
  { revalidate: 86400, tags: ["settings"] },
);

// ✅ 4. getCountries: آمن ومزود بـ Timeout
export async function getCountries() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(
      "https://restcountries.com/v2/all?fields=name,flag",
      {
        signal: controller.signal,
        next: { revalidate: 86400 * 7 }, // كاش أسبوع
      },
    );

    clearTimeout(timeoutId);

    if (!res.ok) throw new Error("Could not fetch countries");

    const countries = await res.json();
    return countries;
  } catch (error) {
    console.error("Error fetching countries:", error);
    return []; // إرجاع مصفوفة فارغة لتفادي إيقاف الواجهة
  }
}

/////////////
// GET - User Specific Data (ديناميكي ومؤمّن بالكامل)

// ✅ 5. getBookings: مؤمنة ضد التصعيد الأفقي للصلاحيات
export async function getBookings() {
  const guestId = await getSessionGuestId();
  if (!guestId) {
    throw new Error("يجب تسجيل الدخول لعرض الحجوزات");
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select(
      "id, created_at, startdate, enddate, numnights, numguests, totalPrice, guestId, cabinId, cabins(name, image)",
    )
    .eq("guestId", guestId) // قراءة آمنة من الجلسة
    .order("startdate");

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  return data;
}

export async function getBooking(id) {
  const guestId = await getSessionGuestId();
  if (!guestId) {
    throw new Error("يجب تسجيل الدخول لعرض الحجز");
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not get loaded");
  }

  // التأكد من الملكية
  if (data.guestId !== guestId) {
    throw new Error("غير مصرح لك بمشاهدة هذا الحجز");
  }

  return data;
}

export async function getGuest(email) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("guests")
    .select("*")
    .eq("email", email)
    .single();

  return data;
}

export async function getBookedDatesByCabinId(cabinId) {
  if (!cabinId) return [];

  const supabase = await createClient();

  let today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  today = today.toISOString();

  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("cabinId", cabinId)
    .or(`startdate.gte.${today},status.eq.checked-in`);

  if (error) {
    console.error(error);
    return [];
  }

  const bookedDates = data
    .map((booking) => {
      return eachDayOfInterval({
        start: new Date(booking.startdate),
        end: new Date(booking.enddate),
      });
    })
    .flat();

  return bookedDates;
}

/////////////
// CREATE

export async function createGuest(newGuest) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("guests")
    .insert([newGuest])
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Guest could not be created");
  }

  return data;
}
