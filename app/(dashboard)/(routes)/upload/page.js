"use client"
import React, { useEffect, useState } from 'react';
import UploadForm from './_components/UploadForm';
import { app } from '@/firebaseConfig';
import { getDownloadURL, getStorage, ref, uploadBytesResumable } from "firebase/storage";
import { doc, getFirestore, setDoc } from "firebase/firestore";
import { useUser } from '@clerk/nextjs';
import { generateRandomString } from '@/app/_utils/GenerateRandomString';
import { useRouter } from 'next/navigation';

function Upload() {
  const { user } = useUser();
  const [progress, setProgress] = useState(0);
  const [uploadCompleted, setUploadCompleted] = useState(false);
  const [fileDocId, setFileDocId] = useState('');
  const storage = getStorage(app);
  const db = getFirestore(app);
  const router = useRouter();

  const uploadFile = (file) => {
    const metadata = { contentType: file.type };
    const storageRef = ref(storage, 'file-upload/' + file?.name);
    const uploadTask = uploadBytesResumable(storageRef, file, metadata);

    uploadTask.on('state_changed',
      (snapshot) => {
        const prog = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(prog);
        if (prog === 100) {
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            console.log("File available at", downloadURL);
            saveInfo(file, downloadURL);
          });
        }
      },
      (error) => {
        console.error("Upload error:", error);
      }
    );
  };

  const saveInfo = async (file, fileUrl) => {
    const docId = generateRandomString().toString();
    try {
      await setDoc(doc(db, "uploadedFile", docId), {
        fileName: file?.name,
        fileSize: file?.size,
        fileType: file?.type,
        fileUrl: fileUrl,
        userEmail: user?.primaryEmailAddress?.emailAddress,
        userName: user?.fullName,
        password: '',
        id: docId,
        shortuUrl: `${window.location.origin}/view-file/${docId}`
      });
      setFileDocId(docId);
      setUploadCompleted(true);
    } catch (error) {
      console.error("Firestore save error:", error);
    }
  };

  useEffect(() => {
    if (uploadCompleted && fileDocId) {
      const timeout = setTimeout(() => {
        router.push('/file-preview/' + fileDocId);
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [uploadCompleted, fileDocId]);

  return (
    <div className='p-5 px-8 md:px-28'>
      <h2 className='text-[20px] text-center m-5'>
        Start <strong className='text-blue-600'>Uploading</strong> File and 
        <strong className='text-blue-600'> Share</strong> it
      </h2>
      <UploadForm uploadBtnClick={(file) => uploadFile(file)} progess={progress} />
    </div>
  );
}

export default Upload;
