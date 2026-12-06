import { permanentRedirect } from "next/navigation";

/** تم نقل المساحات إلى موقع منفصل — تحويل الزيارات القديمة إلى الرئيسية */
export default function SpacesRedirectPage() {
  permanentRedirect("/");
}
