// import { useMemo, useState } from 'react';

// type FormState = {
//   fullName: string;
//   email: string;
//   phone: string;
//   topic: 'Website' | 'Automation' | 'Support' | 'Other';
//   message: string;
//   agree: boolean;
// };

// type FormErrors = Partial<Record<keyof FormState, string>>;

// const initialState: FormState = {
//   fullName: '',
//   email: '',
//   phone: '',
//   topic: 'Website',
//   message: '',
//   agree: false
// };

// function isEmail(value: string) {
//   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
// }

// export default function Contact() {
//   const [form, setForm] = useState<FormState>(initialState);
//   const [submitted, setSubmitted] = useState(false);
//   const [errors, setErrors] = useState<FormErrors>({});

//   const canSubmit = useMemo(() => {
//     return (
//       form.fullName.trim().length >= 2 &&
//       isEmail(form.email) &&
//       form.message.trim().length >= 10 &&
//       form.agree
//     );
//   }, [form]);

//   function validate(next: FormState): FormErrors {
//     const e: FormErrors = {};
//     if (next.fullName.trim().length < 2) e.fullName = 'Please enter your name.';
//     if (!isEmail(next.email)) e.email = 'Please enter a valid email address.';
//     if (next.message.trim().length < 10) e.message = 'Please write at least 10 characters.';
//     if (!next.agree) e.agree = 'You must agree before submitting.';
//     return e;
//   }

//   function onChange<K extends keyof FormState>(key: K, value: FormState[K]) {
//     setSubmitted(false);
//     setForm((prev) => {
//       const next = { ...prev, [key]: value } as FormState;
//       setErrors(validate(next));
//       return next;
//     });
//   }

//   function onSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     const nextErrors = validate(form);
//     setErrors(nextErrors);

//     if (Object.keys(nextErrors).length > 0) return;

//     // Demo submit (no backend). In a real project, you'd POST to your API here.
//     setSubmitted(true);
//     setForm(initialState);
//     setErrors({});
//   }

//   return (
//     <section className="grid gap-6 lg:grid-cols-5 items-start">
//       <div className="lg:col-span-2 rounded-3xl bg-white/65 backdrop-blur border border-white/30 shadow-soft p-6 sm:p-8">
//         <h1 className="text-3xl font-extrabold">Contact</h1>
//         <p className="mt-4 text-slate-700 leading-relaxed">
//           Tell us what you want to build. We usually reply within 24–48 hours.
//           This is a front-end demo form (no server). You can connect it to an API later.
//         </p>

//         <div className="mt-6 grid gap-3">
//           <div className="rounded-2xl bg-white/55 border border-white/40 p-4">
//             <div className="text-xs font-semibold text-slate-600">Email</div>
//             <div className="font-extrabold">hello@spongebiz.dev</div>
//           </div>
//           <div className="rounded-2xl bg-white/55 border border-white/40 p-4">
//             <div className="text-xs font-semibold text-slate-600">WhatsApp</div>
//             <div className="font-extrabold">+234 000 000 0000</div>
//           </div>
//           <div className="rounded-2xl bg-white/55 border border-white/40 p-4">
//             <div className="text-xs font-semibold text-slate-600">Instagram</div>
//             <div className="font-extrabold">@spongebiz</div>
//           </div>
//         </div>
//       </div>

//       <div className="lg:col-span-3 rounded-3xl bg-white/60 backdrop-blur border border-white/30 shadow-soft p-6 sm:p-8">
//         <form onSubmit={onSubmit} className="grid gap-4">
//           {submitted && (
//             <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-emerald-800">
//               Message sent (demo)! We’ll reach out soon.
//             </div>
//           )}

//           <div className="grid gap-4 sm:grid-cols-2">
//             <label className="grid gap-2">
//               <span className="text-sm font-semibold text-slate-700">Full name</span>
//               <input
//                 value={form.fullName}
//                 onChange={(e) => onChange('fullName', e.target.value)}
//                 className="h-11 rounded-2xl bg-white/70 border border-white/50 px-4 outline-none focus:ring-2 focus:ring-slate-900/20"
//                 placeholder="e.g. Frank Okolie"
//               />
//               {errors.fullName && <span className="text-xs text-red-600">{errors.fullName}</span>}
//             </label>

//             <label className="grid gap-2">
//               <span className="text-sm font-semibold text-slate-700">Email</span>
//               <input
//                 value={form.email}
//                 onChange={(e) => onChange('email', e.target.value)}
//                 className="h-11 rounded-2xl bg-white/70 border border-white/50 px-4 outline-none focus:ring-2 focus:ring-slate-900/20"
//                 placeholder="e.g. frank@email.com"
//                 inputMode="email"
//               />
//               {errors.email && <span className="text-xs text-red-600">{errors.email}</span>}
//             </label>
//           </div>

//           <div className="grid gap-4 sm:grid-cols-2">
//             <label className="grid gap-2">
//               <span className="text-sm font-semibold text-slate-700">Phone (optional)</span>
//               <input
//                 value={form.phone}
//                 onChange={(e) => onChange('phone', e.target.value)}
//                 className="h-11 rounded-2xl bg-white/70 border border-white/50 px-4 outline-none focus:ring-2 focus:ring-slate-900/20"
//                 placeholder="+234..."
//               />
//             </label>

//             <label className="grid gap-2">
//               <span className="text-sm font-semibold text-slate-700">Topic</span>
//               <select
//                 value={form.topic}
//                 onChange={(e) => onChange('topic', e.target.value as FormState['topic'])}
//                 className="h-11 rounded-2xl bg-white/70 border border-white/50 px-4 outline-none focus:ring-2 focus:ring-slate-900/20"
//               >
//                 <option value="Website">Website</option>
//                 <option value="Automation">Automation</option>
//                 <option value="Support">Support</option>
//                 <option value="Other">Other</option>
//               </select>
//             </label>
//           </div>

//           <label className="grid gap-2">
//             <span className="text-sm font-semibold text-slate-700">Message</span>
//             <textarea
//               value={form.message}
//               onChange={(e) => onChange('message', e.target.value)}
//               className="min-h-[140px] rounded-2xl bg-white/70 border border-white/50 px-4 py-3 outline-none focus:ring-2 focus:ring-slate-900/20"
//               placeholder="What do you want to build? What pages do you need? Any deadline?"
//             />
//             {errors.message && <span className="text-xs text-red-600">{errors.message}</span>}
//           </label>

//           <label className="flex items-start gap-3 rounded-2xl bg-white/55 border border-white/40 px-4 py-3">
//             <input
//               type="checkbox"
//               checked={form.agree}
//               onChange={(e) => onChange('agree', e.target.checked)}
//               className="mt-1 h-4 w-4"
//             />
//             <div>
//               <div className="text-sm font-semibold text-slate-800">I agree</div>
//               <div className="text-xs text-slate-600">
//                 You can store my message and contact me back.
//               </div>
//               {errors.agree && <div className="text-xs text-red-600 mt-1">{errors.agree}</div>}
//             </div>
//           </label>

//           <button
//             type="submit"
//             disabled={!canSubmit}
//             className="h-12 rounded-2xl bg-slate-900 text-white font-semibold shadow hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed transition"
//           >
//             Send message
//           </button>

//           <p className="text-xs text-slate-600">
//             This project uses React Router for navigation and Tailwind for styling.
//           </p>
//         </form>
//       </div>
//     </section>
//   );
// }


import { useMemo, useState } from "react";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  topic: "Website" | "Automation" | "Support" | "Other";
  message: string;
  agree: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  topic: "Website",
  message: "",
  agree: false,
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const canSubmit = useMemo(() => {
    return (
      form.fullName.trim().length >= 2 &&
      isEmail(form.email) &&
      form.message.trim().length >= 10 &&
      form.agree
    );
  }, [form]);

  function validate(next: FormState): FormErrors {
    const e: FormErrors = {};
    if (next.fullName.trim().length < 2) e.fullName = "Please enter your name.";
    if (!isEmail(next.email)) e.email = "Please enter a valid email address.";
    if (next.message.trim().length < 10) e.message = "Please write at least 10 characters.";
    if (!next.agree) e.agree = "You must agree before submitting.";
    return e;
  }

  function onChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setSubmitted(false);
    setForm((prev) => {
      const next = { ...prev, [key]: value } as FormState;
      setErrors(validate(next));
      return next;
    });
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    // Demo submit (no backend). In a real project, you'd POST to your API here.
    setSubmitted(true);
    setForm(initialState);
    setErrors({});
  }

  return (
    <section className="grid gap-6 lg:grid-cols-5 items-start">
      <div className="lg:col-span-2 rounded-3xl bg-white/65 backdrop-blur border border-white/30 shadow-soft p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold">Contact</h1>
        <p className="mt-4 text-slate-700 leading-relaxed">
          Tell us what you want to build. We usually reply within 24–48 hours.
          This is a front-end demo form (no server). You can connect it to an API later.
        </p>

        <div className="mt-6 grid gap-3">
          <div className="rounded-2xl bg-white/55 border border-white/40 p-4">
            <div className="text-xs font-semibold text-slate-600">Email</div>
            <div className="font-extrabold">hello@spongebiz.dev</div>
          </div>
          <div className="rounded-2xl bg-white/55 border border-white/40 p-4">
            <div className="text-xs font-semibold text-slate-600">WhatsApp</div>
            <div className="font-extrabold">+234 000 000 0000</div>
          </div>
          <div className="rounded-2xl bg-white/55 border border-white/40 p-4">
            <div className="text-xs font-semibold text-slate-600">Instagram</div>
            <div className="font-extrabold">@spongebiz</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3 rounded-3xl bg-white/60 backdrop-blur border border-white/30 shadow-soft p-6 sm:p-8">
        <form onSubmit={onSubmit} className="grid gap-4" data-cy="contactForm">
          {submitted && (
            <div
              className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-emerald-800"
              data-cy="successMessage"
            >
              Message sent (demo)! We’ll reach out soon.
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-slate-700">Full name</span>
              <input
                name="fullName"
                data-cy="fullName"
                type="text"
                value={form.fullName}
                onChange={(e) => onChange("fullName", e.target.value)}
                className="h-11 rounded-2xl bg-white/70 border border-white/50 px-4 outline-none focus:ring-2 focus:ring-slate-900/20"
                placeholder="e.g. Frank Okolie"
              />
              {errors.fullName && <span className="text-xs text-red-600">{errors.fullName}</span>}
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-semibold text-slate-700">Email</span>
              <input
                name="email"
                data-cy="email"
                type="email"
                value={form.email}
                onChange={(e) => onChange("email", e.target.value)}
                className="h-11 rounded-2xl bg-white/70 border border-white/50 px-4 outline-none focus:ring-2 focus:ring-slate-900/20"
                placeholder="e.g. frank@email.com"
                inputMode="email"
              />
              {errors.email && <span className="text-xs text-red-600">{errors.email}</span>}
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-slate-700">Phone (optional)</span>
              <input
                name="phone"
                data-cy="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => onChange("phone", e.target.value)}
                className="h-11 rounded-2xl bg-white/70 border border-white/50 px-4 outline-none focus:ring-2 focus:ring-slate-900/20"
                placeholder="+234..."
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-semibold text-slate-700">Topic</span>
              <select
                name="topic"
                data-cy="topic"
                value={form.topic}
                onChange={(e) => onChange("topic", e.target.value as FormState["topic"])}
                className="h-11 rounded-2xl bg-white/70 border border-white/50 px-4 outline-none focus:ring-2 focus:ring-slate-900/20"
              >
                <option value="Website">Website</option>
                <option value="Automation">Automation</option>
                <option value="Support">Support</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-700">Message</span>
            <textarea
              name="message"
              data-cy="message"
              value={form.message}
              onChange={(e) => onChange("message", e.target.value)}
              className="min-h-[140px] rounded-2xl bg-white/70 border border-white/50 px-4 py-3 outline-none focus:ring-2 focus:ring-slate-900/20"
              placeholder="What do you want to build? What pages do you need? Any deadline?"
            />
            {errors.message && <span className="text-xs text-red-600">{errors.message}</span>}
          </label>

          <label className="flex items-start gap-3 rounded-2xl bg-white/55 border border-white/40 px-4 py-3">
            <input
              name="agree"
              data-cy="agree"
              type="checkbox"
              checked={form.agree}
              onChange={(e) => onChange("agree", e.target.checked)}
              className="mt-1 h-4 w-4"
            />
            <div>
              <div className="text-sm font-semibold text-slate-800">I agree</div>
              <div className="text-xs text-slate-600">You can store my message and contact me back.</div>
              {errors.agree && <div className="text-xs text-red-600 mt-1">{errors.agree}</div>}
            </div>
          </label>

          <button
            data-cy="sendBtn"
            type="submit"
            disabled={!canSubmit}
            className="h-12 rounded-2xl bg-slate-900 text-white font-semibold shadow hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Send message
          </button>

          <p className="text-xs text-slate-600">
            This project uses React Router for navigation and Tailwind for styling.
          </p>
        </form>
      </div>
    </section>
  );
}
