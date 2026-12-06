import { permanentRedirect } from "next/navigation";

/** تم إيقاف السلة بعد فصل المساحات وتأجير المعدات — تحويل الزيارات القديمة إلى الرئيسية */
export default function CartRedirectPage() {
  permanentRedirect("/");
}
