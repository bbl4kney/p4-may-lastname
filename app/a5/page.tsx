"use client";

import { Image } from "@heroui/image";

import { title } from "@/components/primitives";
// import {TextArea} from "@heroui/react";

export default function A5Page() {
  return (
    <div>
      <h1 className={title()}>A5: Defend the Fictional Villain</h1>
      <Image
        alt="magneto with full helmet"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBiqkw60kMyoFpWxEpTJQCRTT7M-oyRWHpyw&s"
        width={100}
      />
      {/* <TextArea
      aria-label="Quick project update"
      className="h-32 w-96"
      placeholder="Share a quick project update..."
    /> */}
      <Image
        alt="live action magneto"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSwZQjErfa4nI4zHKvpmFNdmrIkInBSiMIUQ&s"
        width={100}
      />
      <p>with examples why you think your villain was in the right</p>
      <Image
        alt="cool comic magneto"
        src="https://static0.cbrimages.com/wordpress/wp-content/uploads/2024/09/is-magneto-really-evil.jpg?w=1200&h=675&fit=crophttps://static0.cbrimages.com/wordpress/wp-content/uploads/2024/09/is-magneto-really-evil.jpg?w=1200&h=675&fit=crop"
        width={100}
      />
    </div>
  );
}
