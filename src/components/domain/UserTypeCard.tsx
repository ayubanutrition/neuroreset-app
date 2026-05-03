import { useTranslation } from "react-i18next";
import type { UserType } from "../../types";
import { Card } from "../ui/Card";

interface UserTypeCardProps {
  userType: UserType;
}

export function UserTypeCard({ userType }: UserTypeCardProps) {
  const { t } = useTranslation("usertype");

  return (
    <Card variant="default" className="p-4">
      <div className="nr-label mb-2 text-nr-blue">{t(`${userType}.title`)}</div>
      <p className="text-[12px] leading-6 text-nr-muted">{t(`${userType}.description`)}</p>
    </Card>
  );
}

