export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">About FileShare</h1>
        <p className="text-gray-700 text-lg leading-relaxed">
          FileShare is a secure and user-friendly platform designed to make file sharing simple,
          fast, and safe. Whether you're sending personal documents, sharing images, or
          collaborating with your team, FileShare ensures your files are delivered efficiently.
        </p>

        <div className="mt-6">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">Our Mission</h2>
          <p className="text-gray-600">
            Our mission is to empower users with a reliable platform where file privacy and
            accessibility go hand in hand. We aim to bridge the gap between simplicity and
            security, helping people around the world stay connected and share freely.
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-2xl font-semibold text-blue-600 mb-2">Key Features</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li><strong>Real-time Uploads:</strong> Upload and access files instantly.</li>
            <li><strong>Password Protection:</strong> Secure your files with passwords.</li>
            <li><strong>Email Sharing:</strong> Send files directly to an email address.</li>
            <li><strong>Short URLs:</strong> Easy-to-share custom short links.</li>
            <li><strong>Cross-device Support:</strong> Use FileShare on mobile and desktop.</li>
          </ul>
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
          <p className="text-blue-700 text-sm">
            FileShare was built with ❤️ using Firebase, Clerk Auth, Next.js, and Tailwind CSS.
          </p>
        </div>
      </div>
    </div>
  );
}
