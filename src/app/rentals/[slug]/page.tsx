import { permanentRedirect } from "next/navigation";

/** تم نقل تأجير المعدات إلى موقع منفصل — تحويل الزيارات القديمة إلى الرئيسية */
export default function EquipmentDetailRedirectPage() {
  permanentRedirect("/");
}
