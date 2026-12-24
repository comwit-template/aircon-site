import Link from "next/link";

import { airButton } from "@/services/app/_components/air-button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-sky px-[8vw] text-ink">
      <h1 className="type-subtitle">없는 페이지예요.</h1>
      <p className="type-body">주소가 바뀌었거나 지워진 페이지일 수 있어요.</p>
      <Link href="/" className={airButton()}>
        홈으로 가기
      </Link>
    </main>
  );
}
