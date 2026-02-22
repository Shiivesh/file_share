import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from "@/firebaseConfig";

export default async function ViewFile({ params }) {
  const db = getFirestore(app);
  const docRef = doc(db, "uploadedFile", params.fileId);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return <div className="text-center p-10">404 - File Not Found</div>;
  }

  const data = docSnap.data();
  const fileUrl = data?.fileUrl;
  const fileType = data?.fileType || "";

  if (!fileUrl) {
    return <div className="text-center p-10">No File URL found</div>;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {fileType.startsWith("image/") ? (
        <img src={fileUrl} alt="Shared file" className="max-w-full max-h-screen rounded shadow" />
      ) : fileType.startsWith("video/") ? (
        <video src={fileUrl} controls className="max-w-full max-h-screen rounded shadow" />
      ) : fileType.startsWith("application/pdf") ? (
        <iframe src={fileUrl} className="w-full h-screen" />
      ) : (
        <a href={fileUrl} download className="text-blue-600 underline text-lg">
          Download File
        </a>
      )}
    </div>
  );
}
