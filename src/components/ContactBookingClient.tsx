"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { BookingForm } from "./BookingForm";

export function ContactBookingClient() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") || "";
  return <BookingForm preselectedService={service} />;
}
