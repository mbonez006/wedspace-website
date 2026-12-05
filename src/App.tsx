import { Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import { AccountDeletionPage } from "./pages/AccountDeletionPage";
import { GuestRsvpPage } from "./pages/GuestRsvpPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { SupportPage } from "./pages/SupportPage";
import { TermsOfServicePage } from "./pages/TermsOfServicePage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="guest-rsvp" element={<GuestRsvpPage />} />
        <Route path="wedspace-support" element={<SupportPage />} />
        <Route path="wedspace-privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="wedspace-terms-of-service" element={<TermsOfServicePage />} />
        <Route path="wedspace-delete-account" element={<AccountDeletionPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
