import { useState } from "react";
import {
  Users, UserPlus, Trash2, Heart, ShieldAlert, Plus, CheckCircle, Info,
  MessageSquare, FileText, Send, PhoneCall,
} from "lucide-react";

export function ContactsView() {
  const [contacts, setContacts] = useState([
    { id: "1", name: "Akshay Sharma", rel: "Brother", phone: "+91 98765 12340", delay: 0, active: true, color: "from-[#FF4D9D] to-[#7B61FF]" },
    { id: "2", name: "Priya Reddy", rel: "Best Friend", phone: "+91 98111 87362", delay: 5, active: true, color: "from-[#7B61FF] to-[#4DA3FF]" },
    { id: "3", name: "Mom", rel: "Family", phone: "+91 98222 11023", delay: 0, active: true, color: "from-[#4DA3FF] to-[#2ED2A8]" },
  ]);

  const [customSMS, setCustomSMS] = useState(
    "I feel unsafe. Here is my live tracking link: {link}. Current coordinate estimate is {location}. Please check in on me."
  );
  
  // Add Contact Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formRel, setFormRel] = useState("Family");
  const [formDelay, setFormDelay] = useState(0);

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone) return;

    const gradients = [
      "from-[#FF4D9D] to-[#7B61FF]",
      "from-[#7B61FF] to-[#4DA3FF]",
      "from-[#4DA3FF] to-[#2ED2A8]",
      "from-[#FFB547] to-[#FF4D9D]",
    ];
    const color = gradients[contacts.length % gradients.length];

    const newContact = {
      id: crypto.randomUUID(),
      name: formName,
      phone: formPhone,
      rel: formRel,
      delay: formDelay,
      active: true,
      color,
    };

    setContacts([...contacts, newContact]);
    setFormName("");
    setFormPhone("");
    setFormRel("Family");
    setFormDelay(0);
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const handleToggleActive = (id: string) => {
    setContacts(contacts.map(c => c.id === id ? { ...c, active: !c.active } : c));
  };

  const handleSendTestSMS = (name: string) => {
    alert(`[Simulated SMS] Sent distress mock to ${name}:\n"${customSMS.replace("{link}", "https://safewalk.ai/t/39ad81").replace("{location}", "17.4126° N, 78.4400° E")}"`);
  };

  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* Emergency Contacts List */}
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="glass rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-32 h-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Circles of Trust</div>
              <h2 className="text-xl font-bold font-display flex items-center gap-2 mt-0.5">
                <Users className="w-5 h-5 text-[#FF4D9D]" /> Emergency Contacts
              </h2>
            </div>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="text-xs font-semibold py-2.5 px-4 rounded-xl bg-gradient-primary text-white shadow-glow-pink hover:opacity-90 transition flex items-center gap-1.5"
            >
              <UserPlus className="w-4 h-4" /> Add Guardian
            </button>
          </div>

          {showAddForm && (
            <form onSubmit={handleAddContact} className="mb-6 p-4 rounded-2xl border border-[#7B61FF]/25 bg-[#7B61FF]/[0.02] grid grid-cols-1 md:grid-cols-4 gap-3 animate-in slide-in-from-top-3 duration-200">
              <div className="md:col-span-2">
                <label className="text-[10px] text-muted-foreground uppercase font-semibold">Full Name</label>
                <input
                  type="text" required
                  placeholder="e.g. Priya Sharma"
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs focus:outline-none focus:border-[#FF4D9D]"
                />
              </div>

              <div>
                <label className="text-[10px] text-muted-foreground uppercase font-semibold">Relationship</label>
                <select
                  value={formRel}
                  onChange={e => setFormRel(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs focus:outline-none focus:border-[#FF4D9D]"
                >
                  <option>Family</option>
                  <option>Brother</option>
                  <option>Sister</option>
                  <option>Best Friend</option>
                  <option>Partner</option>
                  <option>Colleague</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-muted-foreground uppercase font-semibold">Phone Number</label>
                <input
                  type="tel" required
                  placeholder="e.g. +91 98765 43210"
                  value={formPhone}
                  onChange={e => setFormPhone(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs focus:outline-none focus:border-[#FF4D9D]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] text-muted-foreground uppercase font-semibold">Dispatch Alert Delay</label>
                <select
                  value={formDelay}
                  onChange={e => setFormDelay(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs focus:outline-none focus:border-[#FF4D9D]"
                >
                  <option value={0}>Instant alert (0 seconds)</option>
                  <option value={5}>5 seconds confirmation delay</option>
                  <option value={10}>10 seconds confirmation delay</option>
                </select>
              </div>

              <div className="md:col-span-2 flex items-end gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-primary text-white text-xs font-semibold shadow-glow-pink hover:opacity-90 transition"
                >
                  Save Guardian
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="py-2.5 px-4 rounded-xl border border-white/15 hover:bg-white/5 text-xs text-muted-foreground transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {contacts.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground text-sm">
              No contacts registered yet. Please add at least one guardian for safety alerts.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contacts.map((c) => (
                <div
                  key={c.id}
                  className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                    c.active ? "bg-white/[0.02] border-white/10" : "bg-black/30 border-white/5 opacity-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${c.color} grid place-items-center text-sm font-bold text-white`}>
                        {c.name[0]}
                      </div>
                      <div>
                        <div className="text-sm font-semibold flex items-center gap-1.5 text-white">
                          {c.name}
                          <span className="text-[10px] text-muted-foreground font-normal bg-white/5 px-2 py-0.5 rounded-full">
                            {c.rel}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground font-mono mt-0.5">{c.phone}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDelete(c.id)}
                      className="w-8 h-8 rounded-lg hover:bg-red-500/10 hover:text-red-400 text-muted-foreground transition grid place-items-center"
                      title="Remove contact"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleActive(c.id)}
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors relative ${
                          c.active ? "bg-[#2ED2A8] shadow-[0_0_10px_rgba(46,210,168,0.4)]" : "bg-white/10"
                        }`}
                        style={{ height: 20, width: 36 }}
                      >
                        <span className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${c.active ? "translate-x-[16px]" : "translate-x-0"}`} />
                      </button>
                      <span className="text-[11px] text-muted-foreground">SOS Active</span>
                    </div>

                    <div className="flex gap-1.5">
                      <button
                        onClick={() => handleSendTestSMS(c.name)}
                        className="p-2 rounded-lg border border-white/10 hover:border-[#7B61FF]/40 hover:bg-[#7B61FF]/5 text-muted-foreground hover:text-white transition grid place-items-center"
                        title="Send test distress message"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={`tel:${c.phone}`}
                        className="p-2 rounded-lg border border-white/10 hover:border-[#FF4D9D]/40 hover:bg-[#FF4D9D]/5 text-muted-foreground hover:text-[#FF4D9D] transition grid place-items-center"
                        title="Simulate Call"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SOS SMS customizer */}
        <div className="glass rounded-3xl p-6">
          <h3 className="text-sm font-semibold font-display mb-1.5 flex items-center gap-2">
            <FileText className="w-4.5 h-4.5 text-[#7B61FF]" /> Custom Distress Message Template
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Customize the message sent to your guardians during SOS activation. Use placeholders for real-time details.
          </p>

          <textarea
            value={customSMS}
            onChange={e => setCustomSMS(e.target.value)}
            rows={3}
            className="w-full p-3 rounded-2xl bg-black/40 border border-white/10 text-xs focus:outline-none focus:border-[#7B61FF] focus:ring-1 focus:ring-[#7B61FF]/25 placeholder-muted-foreground leading-relaxed"
          />

          <div className="mt-2 flex flex-wrap gap-2">
            <span className="text-[9px] font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-muted-foreground">
              {"{link}"} = Live Map Tracker
            </span>
            <span className="text-[9px] font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-muted-foreground">
              {"{location}"} = GPS coordinates
            </span>
            <span className="text-[9px] font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-muted-foreground">
              {"{name}"} = User profile name
            </span>
          </div>
        </div>
      </section>

      {/* Safety Instructions & Stats */}
      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="glass rounded-3xl p-5 border border-emerald-400/20 bg-emerald-400/[0.01]">
          <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 animate-pulse" /> Safety Circles Healthy
          </h3>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            SafeWalk-AI verified that all primary contacts have verified mobile status and active push configurations.
          </p>
          <div className="mt-3.5 space-y-2">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Network Latency</span>
              <span className="font-semibold text-emerald-400">~120ms (Optimal)</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground">Check-in frequency</span>
              <span className="font-semibold text-emerald-400">Every 10 min</span>
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl p-5 relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-[#FF4D9D]/15 blur-2xl" />
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-[#FF4D9D]" /> Quick Call Guidelines
          </h3>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Our system will override phone silence to buzz emergency call alerts. In unsafe conditions:
          </p>
          <ul className="text-[11px] text-muted-foreground mt-2 space-y-2 pl-4 list-decimal">
            <li>Type safe codes or trigger vocal codes to activate.</li>
            <li>Press the hardware power button 5 times to execute silent calls.</li>
            <li>Enable audio broadcast to allow guardians to listen to background sound patterns.</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
