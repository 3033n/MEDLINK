import { useEffect, useState } from "react";
import { Building2, CreditCard, Save, UserPlus, Users } from "lucide-react";
import AppShell from "../components/AppShell.jsx";
import { apiRequest } from "../lib/api.js";

const tabs = [
  { id: "parents", label: "Parents", icon: Users },
  { id: "professors", label: "Professors", icon: UserPlus },
  { id: "students", label: "Students", icon: Users },
  { id: "classes", label: "Classes", icon: Building2 },
  { id: "payments", label: "Payments", icon: CreditCard }
];

const initialParentForm = {
  fullName: "",
  email: "",
  password: "123456",
  phone: "",
  address: ""
};

const initialProfessorForm = {
  fullName: "",
  email: "",
  password: "123456",
  phone: "",
  address: "",
  subjects: ""
};

const initialStudentForm = {
  fullName: "",
  className: "",
  schoolLevel: "",
  emergencyContact: "",
  parent: "",
  classRef: ""
};

const initialClassForm = {
  name: "",
  level: "",
  shift: "evening",
  capacity: 20,
  subjectFocus: "",
  assignedProfessor: ""
};

const initialPaymentForm = {
  student: "",
  parent: "",
  amount: 0,
  periodLabel: "",
  dueDate: "",
  status: "unpaid",
  method: "cash",
  note: ""
};

function Section({ title, subtitle, children }) {
  return (
    <div className="rounded-[28px] border border-slate-100 bg-white p-5 shadow-lg shadow-slate-100/70">
      <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-slate-950">{title}</h3>
      {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
      <div className="mt-5">{children}</div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-600">{label}</span>
      <input
        {...props}
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-cyan-500"
      />
    </label>
  );
}

function Select({ label, children, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-600">{label}</span>
      <select
        {...props}
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-cyan-500"
      >
        {children}
      </select>
    </label>
  );
}

function EntityCard({ title, subtitle, meta, actionLabel, onAction }) {
  return (
    <div className="rounded-[24px] border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-slate-950">{title}</p>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
          {meta ? <p className="mt-2 text-sm text-slate-600">{meta}</p> : null}
        </div>
        {onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="rounded-xl bg-slate-950 px-3 py-2 text-xs font-medium text-white"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default function ManagementPage() {
  const [activeTab, setActiveTab] = useState("parents");
  const [overview, setOverview] = useState({
    parents: [],
    professors: [],
    students: [],
    classes: [],
    payments: []
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");
  const [parentForm, setParentForm] = useState(initialParentForm);
  const [professorForm, setProfessorForm] = useState(initialProfessorForm);
  const [studentForm, setStudentForm] = useState(initialStudentForm);
  const [classForm, setClassForm] = useState(initialClassForm);
  const [paymentForm, setPaymentForm] = useState(initialPaymentForm);

  async function loadOverview() {
    try {
      const data = await apiRequest("/admin/overview");
      setOverview(data);
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  useEffect(() => {
    loadOverview();
  }, []);

  async function handleCreateParent(event) {
    event.preventDefault();
    try {
      await apiRequest("/admin/parents", {
        method: "POST",
        body: parentForm
      });
      setParentForm(initialParentForm);
      setStatusMessage("Parent created successfully.");
      loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleCreateProfessor(event) {
    event.preventDefault();
    try {
      await apiRequest("/admin/professors", {
        method: "POST",
        body: {
          ...professorForm,
          subjects: professorForm.subjects
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        }
      });
      setProfessorForm(initialProfessorForm);
      setStatusMessage("Professor created successfully.");
      loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleCreateStudent(event) {
    event.preventDefault();
    try {
      await apiRequest("/admin/students", {
        method: "POST",
        body: studentForm
      });
      setStudentForm(initialStudentForm);
      setStatusMessage("Student created successfully.");
      loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleCreateClass(event) {
    event.preventDefault();
    try {
      await apiRequest("/admin/classes", {
        method: "POST",
        body: {
          ...classForm,
          capacity: Number(classForm.capacity),
          subjectFocus: classForm.subjectFocus
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        }
      });
      setClassForm(initialClassForm);
      setStatusMessage("Class created successfully.");
      loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleCreatePayment(event) {
    event.preventDefault();
    try {
      await apiRequest("/admin/payments", {
        method: "POST",
        body: {
          ...paymentForm,
          amount: Number(paymentForm.amount)
        }
      });
      setPaymentForm(initialPaymentForm);
      setStatusMessage("Payment record created successfully.");
      loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function markPaymentAsPaid(paymentId) {
    try {
      await apiRequest(`/admin/payments/${paymentId}`, {
        method: "PUT",
        body: { status: "paid" }
      });
      setStatusMessage("Payment updated.");
      loadOverview();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <AppShell title="Management" subtitle="Admin data workspace">
      <div className="space-y-5">
        <div className="flex flex-wrap gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  active ? "bg-slate-950 text-white" : "bg-white text-slate-600"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {statusMessage ? <p className="text-sm text-emerald-600">{statusMessage}</p> : null}
        {error ? <p className="text-sm text-rose-500">{error}</p> : null}

        {activeTab === "parents" ? (
          <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <Section title="Create parent profile" subtitle="Add a new guardian account with basic contact info.">
              <form onSubmit={handleCreateParent} className="grid gap-4">
                <Input label="Full name" value={parentForm.fullName} onChange={(e) => setParentForm((current) => ({ ...current, fullName: e.target.value }))} />
                <Input label="Email" type="email" value={parentForm.email} onChange={(e) => setParentForm((current) => ({ ...current, email: e.target.value }))} />
                <Input label="Password" value={parentForm.password} onChange={(e) => setParentForm((current) => ({ ...current, password: e.target.value }))} />
                <Input label="Phone" value={parentForm.phone} onChange={(e) => setParentForm((current) => ({ ...current, phone: e.target.value }))} />
                <Input label="Address" value={parentForm.address} onChange={(e) => setParentForm((current) => ({ ...current, address: e.target.value }))} />
                <button type="submit" className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-white">
                  <Save size={16} />
                  Save parent
                </button>
              </form>
            </Section>

            <Section title="Parents list" subtitle="Existing accounts you can connect to student profiles.">
              <div className="space-y-3">
                {overview.parents.map((parent) => (
                  <EntityCard
                    key={parent._id}
                    title={parent.fullName}
                    subtitle={parent.email}
                    meta={`${parent.phone || "No phone"} | ${parent.address || "No address"}`}
                  />
                ))}
              </div>
            </Section>
          </div>
        ) : null}

        {activeTab === "professors" ? (
          <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <Section title="Create professor profile" subtitle="Add a teaching account and define subjects.">
              <form onSubmit={handleCreateProfessor} className="grid gap-4">
                <Input label="Full name" value={professorForm.fullName} onChange={(e) => setProfessorForm((current) => ({ ...current, fullName: e.target.value }))} />
                <Input label="Email" type="email" value={professorForm.email} onChange={(e) => setProfessorForm((current) => ({ ...current, email: e.target.value }))} />
                <Input label="Password" value={professorForm.password} onChange={(e) => setProfessorForm((current) => ({ ...current, password: e.target.value }))} />
                <Input label="Phone" value={professorForm.phone} onChange={(e) => setProfessorForm((current) => ({ ...current, phone: e.target.value }))} />
                <Input label="Address" value={professorForm.address} onChange={(e) => setProfessorForm((current) => ({ ...current, address: e.target.value }))} />
                <Input label="Subjects (comma separated)" value={professorForm.subjects} onChange={(e) => setProfessorForm((current) => ({ ...current, subjects: e.target.value }))} />
                <button type="submit" className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-white">
                  <Save size={16} />
                  Save professor
                </button>
              </form>
            </Section>

            <Section title="Professors list" subtitle="Teaching profiles available for assignments and classes.">
              <div className="space-y-3">
                {overview.professors.map((professor) => (
                  <EntityCard
                    key={professor._id}
                    title={professor.fullName}
                    subtitle={professor.email}
                    meta={(professor.subjects || []).join(", ") || "No subjects yet"}
                  />
                ))}
              </div>
            </Section>
          </div>
        ) : null}

        {activeTab === "students" ? (
          <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
            <Section title="Create student profile" subtitle="Link the learner to a parent and optionally a class.">
              <form onSubmit={handleCreateStudent} className="grid gap-4">
                <Input label="Full name" value={studentForm.fullName} onChange={(e) => setStudentForm((current) => ({ ...current, fullName: e.target.value }))} />
                <Input label="Class name" value={studentForm.className} onChange={(e) => setStudentForm((current) => ({ ...current, className: e.target.value }))} />
                <Input label="School level" value={studentForm.schoolLevel} onChange={(e) => setStudentForm((current) => ({ ...current, schoolLevel: e.target.value }))} />
                <Input label="Emergency contact" value={studentForm.emergencyContact} onChange={(e) => setStudentForm((current) => ({ ...current, emergencyContact: e.target.value }))} />
                <Select label="Parent" value={studentForm.parent} onChange={(e) => setStudentForm((current) => ({ ...current, parent: e.target.value }))}>
                  <option value="">Select parent</option>
                  {overview.parents.map((parent) => (
                    <option key={parent._id} value={parent._id}>
                      {parent.fullName}
                    </option>
                  ))}
                </Select>
                <Select label="Class reference" value={studentForm.classRef} onChange={(e) => setStudentForm((current) => ({ ...current, classRef: e.target.value }))}>
                  <option value="">Select class</option>
                  {overview.classes.map((classroom) => (
                    <option key={classroom._id} value={classroom._id}>
                      {classroom.name}
                    </option>
                  ))}
                </Select>
                <button type="submit" className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-white">
                  <Save size={16} />
                  Save student
                </button>
              </form>
            </Section>

            <Section title="Students list" subtitle="Learners already linked to the platform.">
              <div className="space-y-3">
                {overview.students.map((student) => (
                  <EntityCard
                    key={student._id}
                    title={student.fullName}
                    subtitle={`${student.className} | ${student.schoolLevel || "No level"}`}
                    meta={`Parent: ${student.parent?.fullName || "N/A"} | Payment: ${student.paymentStatus}`}
                  />
                ))}
              </div>
            </Section>
          </div>
        ) : null}

        {activeTab === "classes" ? (
          <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
            <Section title="Create class" subtitle="Set up a teaching group and assign the lead professor.">
              <form onSubmit={handleCreateClass} className="grid gap-4">
                <Input label="Class name" value={classForm.name} onChange={(e) => setClassForm((current) => ({ ...current, name: e.target.value }))} />
                <Input label="Level" value={classForm.level} onChange={(e) => setClassForm((current) => ({ ...current, level: e.target.value }))} />
                <Select label="Shift" value={classForm.shift} onChange={(e) => setClassForm((current) => ({ ...current, shift: e.target.value }))}>
                  <option value="evening">Evening</option>
                  <option value="weekend">Weekend</option>
                  <option value="private">Private</option>
                </Select>
                <Input label="Capacity" type="number" value={classForm.capacity} onChange={(e) => setClassForm((current) => ({ ...current, capacity: e.target.value }))} />
                <Input label="Subject focus (comma separated)" value={classForm.subjectFocus} onChange={(e) => setClassForm((current) => ({ ...current, subjectFocus: e.target.value }))} />
                <Select label="Assigned professor" value={classForm.assignedProfessor} onChange={(e) => setClassForm((current) => ({ ...current, assignedProfessor: e.target.value }))}>
                  <option value="">Select professor</option>
                  {overview.professors.map((professor) => (
                    <option key={professor._id} value={professor._id}>
                      {professor.fullName}
                    </option>
                  ))}
                </Select>
                <button type="submit" className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-white">
                  <Save size={16} />
                  Save class
                </button>
              </form>
            </Section>

            <Section title="Classes list" subtitle="Your academic structure for planning and assignment.">
              <div className="space-y-3">
                {overview.classes.map((classroom) => (
                  <EntityCard
                    key={classroom._id}
                    title={classroom.name}
                    subtitle={`${classroom.level} | ${classroom.shift}`}
                    meta={`Professor: ${classroom.assignedProfessor?.fullName || "Not assigned"} | Focus: ${(classroom.subjectFocus || []).join(", ")}`}
                  />
                ))}
              </div>
            </Section>
          </div>
        ) : null}

        {activeTab === "payments" ? (
          <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
            <Section title="Create payment record" subtitle="Track billing status by student and month.">
              <form onSubmit={handleCreatePayment} className="grid gap-4">
                <Select label="Student" value={paymentForm.student} onChange={(e) => {
                  const selectedStudent = overview.students.find((student) => student._id === e.target.value);
                  setPaymentForm((current) => ({
                    ...current,
                    student: e.target.value,
                    parent: selectedStudent?.parent?._id || ""
                  }));
                }}>
                  <option value="">Select student</option>
                  {overview.students.map((student) => (
                    <option key={student._id} value={student._id}>
                      {student.fullName}
                    </option>
                  ))}
                </Select>
                <Input label="Amount" type="number" value={paymentForm.amount} onChange={(e) => setPaymentForm((current) => ({ ...current, amount: e.target.value }))} />
                <Input label="Period label" value={paymentForm.periodLabel} onChange={(e) => setPaymentForm((current) => ({ ...current, periodLabel: e.target.value }))} />
                <Input label="Due date" type="date" value={paymentForm.dueDate} onChange={(e) => setPaymentForm((current) => ({ ...current, dueDate: e.target.value }))} />
                <Select label="Status" value={paymentForm.status} onChange={(e) => setPaymentForm((current) => ({ ...current, status: e.target.value }))}>
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                  <option value="partial">Partial</option>
                </Select>
                <Select label="Method" value={paymentForm.method} onChange={(e) => setPaymentForm((current) => ({ ...current, method: e.target.value }))}>
                  <option value="cash">Cash</option>
                  <option value="bank-transfer">Bank transfer</option>
                  <option value="card">Card</option>
                </Select>
                <Input label="Note" value={paymentForm.note} onChange={(e) => setPaymentForm((current) => ({ ...current, note: e.target.value }))} />
                <button type="submit" className="flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-white">
                  <Save size={16} />
                  Save payment
                </button>
              </form>
            </Section>

            <Section title="Payments list" subtitle="Mark due records as paid when cash or transfer is received.">
              <div className="space-y-3">
                {overview.payments.map((payment) => (
                  <EntityCard
                    key={payment._id}
                    title={`${payment.student?.fullName || "Student"} - ${payment.amount} MAD`}
                    subtitle={`${payment.periodLabel} | ${payment.status}`}
                    meta={`Parent: ${payment.parent?.fullName || "N/A"} | Due: ${new Date(payment.dueDate).toLocaleDateString()}`}
                    actionLabel={payment.status === "paid" ? "Paid" : "Mark paid"}
                    onAction={payment.status === "paid" ? undefined : () => markPaymentAsPaid(payment._id)}
                  />
                ))}
              </div>
            </Section>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}
