import Link from "next/link";

function LoginMessage() {
  return (
    <div className="grid bg-primary-800 px-6">
      <div className="self-center py-12 text-center">
        <p className="mb-3 text-xl">Almost there — sign in to finish reserving.</p>
        <p className="mx-auto mb-6 max-w-sm text-primary-300">
          Your selected dates stay on this page. After signing in you can add
          your guests and confirm — payment is on arrival.
        </p>
        <Link
          href="/login"
          className="inline-block bg-accent-500 px-6 py-3 font-semibold text-primary-800 transition-colors hover:bg-accent-600"
        >
          Sign in to reserve
        </Link>
      </div>
    </div>
  );
}

export default LoginMessage;
