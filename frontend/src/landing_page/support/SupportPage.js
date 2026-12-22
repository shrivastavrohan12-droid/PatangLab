import React from "react";

import Hero from "./Hero";
import CreateTicket from "./CreateTicket";

// Support page – renders the hero section and the ticket‑creation form.
// Navbar and Footer are already rendered globally in src/index.js, so they are not needed here.

function SupportPage() {
  return (
    <>
      <Hero />
      <CreateTicket />
    </>
  );
}

export default SupportPage;
