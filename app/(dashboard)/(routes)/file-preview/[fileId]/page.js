"use client";

import { useEffect, useState } from "react";
import { getFirestore, doc, getDoc, updateDoc } from "firebase/firestore";
import { app } from "@/firebaseConfig";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation"; // ✅ router added
import emailjs from "@emailjs/browser";

export default function FilePreview() {
  const params = useParams();
  const router = useRouter(); // ✅ useRouter hook
  const fileId = params?.fileId;

  const [fileData, setFileData] = useState(null);
  const [password, setPassword] = useState("");
  const [enablePassword, setEnablePassword] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const db = getFirestore(app);

  useEffect(() => {
    async function fetchData() {
      if (!fileId) return;
      const docRef = doc(db, "uploadedFile", fileId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setFileData(data);
        setPassword(data.password || "");
        setEnablePassword(data.password ? true : false);
      } else {
        console.log("No such document!");
      }
    }

    fetchData();
  }, [fileId]);

  const handleSavePassword = async () => {
    if (!fileId) return;
    const docRef = doc(db, "uploadedFile", fileId);
    await updateDoc(docRef, {
      password: enablePassword ? password : "",
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(fileData.shortuUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = () => {
    if (!email || !fileData?.shortuUrl) return;

    emailjs.send(
      "service_qckrv9f",
      "template_tiyps5c",
      {
        to_email: email,
        short_url: fileData.shortuUrl,
        file_name: fileData.fileName,
      },
      "WUg9dHG2uKb4ZxToq"
    )
    .then(() => {
      setEmailSent(true);
      setTimeout(() => setEmailSent(false), 2000);
    })
    .catch((err) => {
      console.error("Email send failed:", err);
    });
  };

  if (!fileData) return <div className="p-5">Loading file...</div>;

  return (
    <div className="p-10">
      {/* ✅ Go Back Button */}
      <button
        onClick={() => router.push("/upload")}
        className="mb-4 text-l text-black hover:underline flex items-center gap-1 cursor-pointer"
      >
        ← Go to Upload
      </button>

      <h2 className="text-2xl font-bold mb-4">File Preview</h2>

      <div className="flex flex-col md:flex-row gap-5">
        {/* File Card */}
        <div className="border rounded-lg p-5 shadow-md w-fit">
          <Image
            src={fileData.fileUrl}
            alt="File preview"
            width={250}
            height={250}
            className="rounded"
          />
          <p className="mt-2 font-medium">{fileData.fileName}</p>
          <p className="text-sm text-gray-600">{fileData.fileType}</p>
          <p className="text-sm text-gray-600">
            {(fileData.fileSize / 1024).toFixed(2)} KB
          </p>
        </div>

        {/* Controls */}
        <div className="flex-1 space-y-4">
          {/* Short URL */}
          <div>
            <label className="text-sm font-medium">Short URL</label>
            <div className="flex mt-1">
              <input
                className="w-full border px-3 py-2 rounded-l"
                readOnly
                value={fileData.shortuUrl}
              />
              <button
                onClick={handleCopyUrl}
                className="bg-blue-600 text-white px-3 py-2 rounded-r hover:bg-blue-400 cursor-pointer"
              >
                Copy
              </button>
            </div>
            {copied && <p className="text-green-600 text-sm mt-1">Copied!</p>}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium mb-1 flex items-center gap-2">
              <input
                type="checkbox"
                checked={enablePassword}
                onChange={() => setEnablePassword(!enablePassword)}
              />
              Enable Password?
            </label>

            {enablePassword && (
              <input
                className="w-full border px-3 py-2 rounded mt-2"
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            )}

            <button
              onClick={handleSavePassword}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-400 cursor-pointer"
            >
              Save
            </button>

            {isSaved && (
              <p className="text-green-600 mt-1 text-sm">
                Password saved successfully!
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium">Send File to Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full border px-3 py-2 rounded mt-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={handleSendEmail}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-400 cursor-pointer"
            >
              Send Email
            </button>
            {emailSent && (
              <p className="text-green-600 mt-1 text-sm">
                Email sent successfully!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
