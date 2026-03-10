import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";

// Import all exported components
import { Alert } from "./components/Alert";
import { Banner } from "./components/Banner";
import BtnGradient from "./components/BtnGradient";
import { Button } from "./components/Button";
import { Checkbox } from "./components/Checkbox";
import { CheckboxCard } from "./components/CheckboxCard";
import { Chip } from "./components/Chip";
import FileUploader from "./components/FileUploader";
import { Icon } from "./components/Icon";
import { Input } from "./components/Input";
import Pagination from "./components/Pagination";
import { Radio } from "./components/Radio";
import { RadioCard } from "./components/RadioCard";
import StatCard from "./components/StatCard";
import ActivityItem from "./components/ActivityItem";
import { Toast } from "./components/Toast";
import { Toggle } from "./components/Toggle";
import TopNavWeb from "./components/TopNavWeb";
import NavSideWeb from "./components/NavSideWeb";

const App = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [isToggled, setIsToggled] = useState(true);
  const [selectedRadio, setSelectedRadio] = useState("optionA");

  return (
    <div className="min-h-screen bg-brg-black-20">
      <TopNavWeb
        title="Component Library"
        userName="Developer"
        userInitials="DV"
      />

      <div className="flex">
        <NavSideWeb />

        <main className="flex-1 p-12 space-y-16 overflow-auto">
          {/* Header */}
          <div className="border-b border-brg-black-100 pb-8">
            <h1 className="text-heading-lg font-bold text-brg-black-800 tracking-tight">
              Bardge Design System
            </h1>
            <p className="mt-2 text-body-md text-brg-black-500">
              Interactive playground showcasing all UI components and their
              variants.
            </p>
          </div>

          {/* ─── BUTTONS ────────────────────────────────────── */}
          <section className="space-y-6">
            <h2 className="text-heading-xs font-semibold text-brg-black-800">
              Buttons
            </h2>

            <div className="bg-white p-8 rounded-2xl border border-brg-black-100 space-y-8">
              {/* Brand color buttons */}
              <div className="space-y-3">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Brand Color
                </h3>
                <div className="flex flex-wrap gap-4 items-center">
                  <Button variant="Primary" color="Brand">
                    Primary
                  </Button>
                  <Button variant="Outline" color="Brand">
                    Outline
                  </Button>
                  <Button variant="Filled" color="Brand">
                    Filled
                  </Button>
                  <Button variant="Primary" color="Brand" disabled>
                    Disabled
                  </Button>
                  <Button variant="Outline" color="Brand" disabled>
                    Disabled Outline
                  </Button>
                </div>
              </div>

              {/* Core I color buttons */}
              <div className="space-y-3">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Core I Color
                </h3>
                <div className="flex flex-wrap gap-4 items-center">
                  <Button variant="Primary" color="Core I">
                    Primary
                  </Button>
                  <Button variant="Outline" color="Core I">
                    Outline
                  </Button>
                  <Button variant="Filled" color="Core I">
                    Filled
                  </Button>
                </div>
              </div>

              {/* Size variants */}
              <div className="space-y-3">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Sizes
                </h3>
                <div className="flex flex-wrap gap-4 items-end">
                  <Button variant="Primary" size="Small">
                    Small
                  </Button>
                  <Button variant="Primary" size="Mid">
                    Mid
                  </Button>
                  <Button variant="Primary" size="Large">
                    Large
                  </Button>
                </div>
              </div>

              {/* Gradient button */}
              <div className="space-y-3">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Gradient Buttons
                </h3>
                <div className="flex flex-wrap gap-4 items-center">
                  <BtnGradient
                    text="Pink Variant"
                    variant="pink"
                    iconName="bullhorn"
                  />
                  <BtnGradient text="Purple Variant" variant="purple" />
                </div>
              </div>
            </div>
          </section>

          {/* ─── FORM CONTROLS ──────────────────────────────── */}
          <section className="space-y-6">
            <h2 className="text-heading-xs font-semibold text-brg-black-800">
              Form Controls
            </h2>

            <div className="bg-white p-8 rounded-2xl border border-brg-black-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {/* Inputs */}
              <div className="space-y-6">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Text Input
                </h3>
                <Input label="Email Address" placeholder="you@example.com" />
                <Input
                  label="Password"
                  type="password"
                  placeholder=" "
                  error
                  helperText="Password is too short"
                />
                <Input label="Disabled" placeholder=" " disabled />
              </div>

              {/* Checkboxes & Toggles */}
              <div className="space-y-6">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Selection
                </h3>
                <Checkbox
                  label="Accept Terms & Conditions"
                  checked={isChecked}
                  onChange={() => setIsChecked(!isChecked)}
                />
                <Checkbox label="Disabled option" disabled />
                <Toggle
                  label="Enable notifications"
                  checked={isToggled}
                  onChange={() => setIsToggled(!isToggled)}
                />
                <CheckboxCard
                  title="Premium Plan"
                  subtext="$29/month billed annually"
                  checked={!isChecked}
                  onChange={() => setIsChecked(!isChecked)}
                />
              </div>

              {/* Radio */}
              <div className="space-y-6">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Radio Buttons
                </h3>
                <Radio
                  label="Option A"
                  name="demo-radio"
                  value="optionA"
                  checked={selectedRadio === "optionA"}
                  onChange={() => setSelectedRadio("optionA")}
                />
                <Radio
                  label="Option B"
                  name="demo-radio"
                  value="optionB"
                  checked={selectedRadio === "optionB"}
                  onChange={() => setSelectedRadio("optionB")}
                />
                <RadioCard
                  title="Monthly"
                  subtext="₦5,000/month"
                  name="plan-radio"
                  value="monthly"
                  checked={selectedRadio === "optionA"}
                  onChange={() => setSelectedRadio("optionA")}
                />
                <RadioCard
                  title="Annual"
                  subtext="₦50,000/year — Save 17%"
                  name="plan-radio"
                  value="annual"
                  checked={selectedRadio === "optionB"}
                  onChange={() => setSelectedRadio("optionB")}
                />
              </div>
            </div>
          </section>

          {/* ─── FILE UPLOADER ──────────────────────────────── */}
          <section className="space-y-6">
            <h2 className="text-heading-xs font-semibold text-brg-black-800">
              File Uploader
            </h2>
            <div className="bg-white p-8 rounded-2xl border border-brg-black-100 flex flex-wrap gap-8">
              <FileUploader state="default" />
              <FileUploader
                state="uploading"
                fileName="People.csv"
                fileSize="2.5MB"
                progress={60}
              />
              <FileUploader
                state="uploaded"
                fileName="People.csv"
                fileSize="2.5MB"
                progress={100}
              />
              <FileUploader
                state="error"
                fileName="People.csv"
                errorMessage="Missing attributes on lines: 2, 3"
              />
            </div>
          </section>

          {/* ─── CHIPS ──────────────────────────────────────── */}
          <section className="space-y-6">
            <h2 className="text-heading-xs font-semibold text-brg-black-800">
              Chips
            </h2>
            <div className="bg-white p-8 rounded-2xl border border-brg-black-100 space-y-6">
              <div className="space-y-3">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Status Chips
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Chip label="Neutral" intent="neutral" variant="status" />
                  <Chip label="On Track" intent="onTrack" variant="status" />
                  <Chip label="Success" intent="success" variant="status" />
                  <Chip label="Pending" intent="pending" variant="status" />
                  <Chip label="Danger" intent="danger" variant="status" />
                  <Chip label="Extra" intent="extra" variant="status" />
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Other Chip Variants
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Chip
                    label="Input chip"
                    variant="input"
                    onRemove={() => {}}
                  />
                  <Chip
                    label="Filter chip"
                    variant="filter"
                    onRemove={() => {}}
                  />
                  <Chip label="Label chip" variant="label" />
                </div>
              </div>
            </div>
          </section>

          {/* ─── FEEDBACK & ALERTS ──────────────────────────── */}
          <section className="space-y-6">
            <h2 className="text-heading-xs font-semibold text-brg-black-800">
              Feedback & Alerts
            </h2>
            <div className="bg-white p-8 rounded-2xl border border-brg-black-100 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Alerts */}
              <div className="space-y-4 flex flex-col items-start">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Alerts
                </h3>
                <Alert
                  intent="error"
                  heading="Payment Failed"
                  text="Your credit card has expired. Please update your payment method."
                  actionButton={{ text: "Update", onClick: () => {} }}
                />
                <Alert
                  intent="warning"
                  heading="Usage Limit"
                  text="You have used 90% of your API quota this month."
                />
                <Alert
                  intent="error"
                  text="A simple inline error alert without heading."
                />
              </div>

              {/* Banners & Toasts */}
              <div className="space-y-4 flex flex-col items-start">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Banner
                </h3>
                <Banner
                  heading="Pro Tip"
                  text="You can invite team members from the Settings page."
                  actionButton={{ text: "Go to Settings", onClick: () => {} }}
                  onClose={() => {}}
                />
                <Banner text="A simple inline banner without heading." />

                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider mt-4">
                  Toasts
                </h3>
                <Toast
                  intent="success"
                  text="Changes saved successfully"
                  onClose={() => {}}
                />
                <Toast
                  intent="error"
                  text="Failed to delete item"
                  onClose={() => {}}
                />
                <Toast
                  intent="success"
                  heading="Upload Complete"
                  text="People.csv has been processed."
                  onClose={() => {}}
                />
              </div>
            </div>
          </section>

          {/* ─── DATA DISPLAY ───────────────────────────────── */}
          <section className="space-y-6">
            <h2 className="text-heading-xs font-semibold text-brg-black-800">
              Data Display
            </h2>
            <div className="bg-white p-8 rounded-2xl border border-brg-black-100 space-y-8">
              {/* Stat Cards */}
              <div className="space-y-3">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Stat Cards
                </h3>
                <div className="flex flex-wrap gap-6">
                  <StatCard
                    title="Expired Passes"
                    value="8,934"
                    iconName="ticket-alt"
                    theme="red"
                  />
                  <StatCard
                    title="Active Users"
                    value="12,450"
                    iconName="users"
                    theme="brand"
                  />
                  <StatCard
                    title="Revenue"
                    value="₦4.5M"
                    iconName="money-bill"
                    theme="green"
                  />
                </div>
              </div>

              {/* Activity Items */}
              <div className="space-y-3">
                <h3 className="text-body-sm font-medium text-brg-black-400 uppercase tracking-wider">
                  Activity Items
                </h3>
                <div className="border border-brg-black-100 rounded-lg overflow-hidden">
                  <ActivityItem
                    title="Client plan purchase"
                    subtitle="Quarterly"
                    dateStr="10 mins ago"
                    statusText="Success"
                    statusTheme="success"
                    amount="₦20,800.00"
                    iconName="shopping-bag"
                  />
                  <ActivityItem
                    title="Subscription renewal"
                    subtitle="Annual"
                    dateStr="2 hours ago"
                    statusText="Pending"
                    statusTheme="warning"
                    amount="₦120,000.00"
                    iconName="credit-card"
                  />
                  <ActivityItem
                    title="Refund processed"
                    dateStr="Yesterday"
                    statusText="Error"
                    statusTheme="error"
                    amount="-₦5,000.00"
                    iconName="undo"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ─── NAVIGATION & PAGINATION ────────────────────── */}
          <section className="space-y-6">
            <h2 className="text-heading-xs font-semibold text-brg-black-800">
              Pagination
            </h2>
            <div className="bg-white p-8 rounded-2xl border border-brg-black-100">
              <Pagination
                currentPage={3}
                totalResults={500}
                resultsPerPage={50}
                onPageChange={(page) => console.log(`Page: ${page}`)}
              />
            </div>
          </section>

          {/* ─── ICONS SHOWCASE ─────────────────────────────── */}
          <section className="space-y-6">
            <h2 className="text-heading-xs font-semibold text-brg-black-800">
              Icons (Sample)
            </h2>
            <div className="bg-white p-8 rounded-2xl border border-brg-black-100">
              <div className="flex flex-wrap gap-6 items-center">
                {[
                  "chevron-left",
                  "chevron-right",
                  "chevron-down",
                  "chevron-up",
                  "check",
                  "times",
                  "plus",
                  "minus",
                  "search",
                  "bell",
                  "cog",
                  "user",
                  "users",
                  "home",
                  "shopping-bag",
                  "credit-card",
                ].map((name) => (
                  <div
                    key={name}
                    className="flex flex-col items-center gap-2 w-16"
                  >
                    <Icon name={name} className="w-5 h-5 text-brg-black-600" />
                    <span className="text-body-xs text-brg-black-400 text-center truncate w-full">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Bottom spacing */}
          <div className="h-8" />
        </main>
      </div>
    </div>
  );
};

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
