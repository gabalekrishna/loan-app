"use client";
import InputField from "@/component/common/Input/Input";
import UploadBox from "@/component/common/UploadBox/UploadBox";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <main>
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <h1>Welcome to Next.js!</h1>
        <InputField title="Hellobc" placeholder="Hello bc" />

        <UploadBox
          title="Upload Aadhaar"
          required
          maxSize={10}
          acceptedTypes={["image/png", "application/pdf"]}
          onFilesChange={(files) => console.log("Files:", files)}
        />
      </main>
    </div>
  );
}
