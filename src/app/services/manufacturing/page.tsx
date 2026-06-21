import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/serviceDetails";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: serviceDetails["manufacturing"].metaTitle,
};

export default function Page() {
  return <ServiceDetailTemplate data={serviceDetails["manufacturing"]} />;
}
