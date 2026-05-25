import { useState } from 'react';
import { useTheme } from './hooks';
import { useToast } from './Toast';
import { Modal } from './components/Modal';
import { Layout, Sidebar, Navbar } from './components/Layout';
import { Card } from './components/Card';
import { Widget } from './components/Widget';
import { Table } from './components/Table';
import { ChartWrapper } from './components/ChartWrapper';
import { Button } from './components/Button';

type Page = 'dashboard' | 'analytics' | 'users' | 'orders' | 'products' | 'settings';

interface Product {
  id: number; name: string; emoji: string; category: string; price: string;
  stock: number; sales: number; revenue: string; status: string;
}

interface User {
  id: number; name: string; email: string; role: string; department: string;
  status: string; joined: string;
}

interface Order {
  id: string; customer: string; product: string; amount: string; date: string;
  payment: string; status: string;
}

const initialProducts: Product[] = [
  { id: 1, name: 'MacBook Pro 14"', emoji: '\u{1F4BB}', category: 'Laptops', price: '$2,199', stock: 45, sales: 187, revenue: '$45,200', status: 'Active' },
  { id: 2, name: 'iPhone 16 Pro', emoji: '\u{1F4F1}', category: 'Phones', price: '$1,199', stock: 120, sales: 312, revenue: '$38,100', status: 'Active' },
  { id: 3, name: 'iPad Air M2', emoji: '\u{1F4FA}', category: 'Tablets', price: '$799', stock: 68, sales: 98, revenue: '$21,500', status: 'Active' },
  { id: 4, name: 'AirPods Pro 2', emoji: '\u{1F3A7}', category: 'Audio', price: '$249', stock: 230, sales: 445, revenue: '$18,900', status: 'Active' },
  { id: 5, name: 'Apple Watch Ultra', emoji: '\u{231A}', category: 'Wearables', price: '$899', stock: 32, sales: 76, revenue: '$12,400', status: 'Active' },
  { id: 6, name: 'Mac Mini M4', emoji: '\u{1F5A5}\u{FE0F}', category: 'Desktops', price: '$1,599', stock: 18, sales: 42, revenue: '$8,900', status: 'Active' },
  { id: 7, name: 'Studio Display', emoji: '\u{1F4BE}', category: 'Monitors', price: '$1,599', stock: 12, sales: 28, revenue: '$6,300', status: 'Low Stock' },
  { id: 8, name: 'AirPods 4', emoji: '\u{1F50A}', category: 'Audio', price: '$179', stock: 0, sales: 198, revenue: '$7,200', status: 'Out of Stock' },
];

const initialUsers: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', department: 'Engineering', status: 'Active', joined: '2024-03-12' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', department: 'Marketing', status: 'Active', joined: '2024-06-08' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', department: 'Design', status: 'Inactive', joined: '2024-09-22' },
  { id: 4, name: 'Dave Brown', email: 'dave@example.com', role: 'Editor', department: 'Engineering', status: 'Active', joined: '2025-01-15' },
  { id: 5, name: 'Eve Davis', email: 'eve@example.com', role: 'Viewer', department: 'Support', status: 'Active', joined: '2025-02-28' },
  { id: 6, name: 'Frank Miller', email: 'frank@example.com', role: 'Admin', department: 'Finance', status: 'Active', joined: '2024-11-03' },
  { id: 7, name: 'Grace Lee', email: 'grace@example.com', role: 'Editor', department: 'Product', status: 'Pending', joined: '2025-04-10' },
  { id: 8, name: 'Henry Wilson', email: 'henry@example.com', role: 'Viewer', department: 'Design', status: 'Inactive', joined: '2024-07-19' },
];

const initialOrders: Order[] = [
  { id: '#ORD-001', customer: 'Alice Johnson', product: 'MacBook Pro 14"', amount: '$2,199', date: '2026-05-24', payment: 'Paid', status: 'Shipped' },
  { id: '#ORD-002', customer: 'Bob Smith', product: 'AirPods Max', amount: '$549', date: '2026-05-24', payment: 'Paid', status: 'Processing' },
  { id: '#ORD-003', customer: 'Carol White', product: 'iPad Air M2', amount: '$799', date: '2026-05-23', payment: 'Pending', status: 'Pending' },
  { id: '#ORD-004', customer: 'Dave Brown', product: 'Apple Watch Ultra', amount: '$899', date: '2026-05-23', payment: 'Paid', status: 'Shipped' },
  { id: '#ORD-005', customer: 'Eve Davis', product: 'iPhone 16 Pro', amount: '$1,199', date: '2026-05-22', payment: 'Refunded', status: 'Cancelled' },
  { id: '#ORD-006', customer: 'Frank Miller', product: 'Mac Mini M4', amount: '$1,599', date: '2026-05-22', payment: 'Paid', status: 'Processing' },
  { id: '#ORD-007', customer: 'Grace Lee', product: 'AirPods Pro 2', amount: '$249', date: '2026-05-21', payment: 'Paid', status: 'Shipped' },
  { id: '#ORD-008', customer: 'Henry Wilson', product: 'Studio Display', amount: '$1,599', date: '2026-05-21', payment: 'Pending', status: 'Pending' },
];

const activities = [
  { user: 'Alice Johnson', action: 'placed order #ORD-001', time: '2 min ago', type: 'order' as const },
  { user: 'Bob Smith', action: 'registered as new customer', time: '15 min ago', type: 'user' as const },
  { user: 'Carol White', action: 'requested refund on #ORD-003', time: '1 hour ago', type: 'refund' as const },
  { user: 'System', action: 'weekly backup completed', time: '2 hours ago', type: 'system' as const },
  { user: 'Dave Brown', action: 'upgraded to premium plan', time: '3 hours ago', type: 'upgrade' as const },
  { user: 'Eve Davis', action: 'changed account password', time: '5 hours ago', type: 'security' as const },
  { user: 'Frank Miller', action: 'submitted support ticket', time: '6 hours ago', type: 'support' as const },
];

function BarChart({ data, color = 'var(--rdk-primary)', height = 200, labels }: { data: number[]; color?: string; height?: number; labels?: string[] }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height, paddingTop: 8 }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
          <div style={{
            width: '100%', height: `${(v / max) * 100}%`,
            background: `linear-gradient(to top, ${color}, ${color}88)`,
            borderRadius: '4px 4px 0 0', minHeight: 4,
            transition: 'height 0.4s ease',
          }} />
          {labels && <span style={{ fontSize: '0.6rem', color: 'var(--rdk-text-secondary)', whiteSpace: 'nowrap' }}>{labels[i]}</span>}
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const m: Record<string, { bg: string; text: string }> = {
    Shipped: { bg: 'rgba(34,197,94,0.12)', text: 'var(--rdk-success)' },
    Processing: { bg: 'rgba(59,130,246,0.12)', text: 'var(--rdk-primary)' },
    Pending: { bg: 'rgba(245,158,11,0.12)', text: 'var(--rdk-warning)' },
    Cancelled: { bg: 'rgba(239,68,68,0.12)', text: 'var(--rdk-error)' },
    Active: { bg: 'rgba(34,197,94,0.12)', text: 'var(--rdk-success)' },
    Inactive: { bg: 'rgba(100,116,139,0.12)', text: 'var(--rdk-text-secondary)' },
    'Low Stock': { bg: 'rgba(245,158,11,0.12)', text: 'var(--rdk-warning)' },
    'Out of Stock': { bg: 'rgba(239,68,68,0.12)', text: 'var(--rdk-error)' },
    Paid: { bg: 'rgba(34,197,94,0.12)', text: 'var(--rdk-success)' },
    Refunded: { bg: 'rgba(100,116,139,0.12)', text: 'var(--rdk-text-secondary)' },
  };
  const s = m[status] || { bg: 'rgba(100,116,139,0.12)', text: 'var(--rdk-text-secondary)' };
  return <span style={{ background: s.bg, color: s.text, padding: '3px 10px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap' }}>{status}</span>;
}

function Avatar({ name }: { name: string }) {
  return <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--rdk-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0 }}>{name.charAt(0)}</div>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ fontSize: '0.8rem', color: 'var(--rdk-text-secondary)', marginBottom: 6, fontWeight: 500, display: 'block' }}>{label}</label>
      {children}
    </div>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid var(--rdk-border)', background: 'var(--rdk-surface)', color: 'var(--rdk-text)', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }} {...props} />;
}

function Select({ options, value, onChange }: { options: string[]; value?: string; onChange?: (v: string) => void }) {
  return (
    <select value={value} onChange={(e) => onChange?.(e.target.value)} style={{ width: '100%', padding: '9px 12px', borderRadius: 6, border: '1px solid var(--rdk-border)', background: 'var(--rdk-surface)', color: 'var(--rdk-text)', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function DashboardPage() {
  const { toast } = useToast();
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--rdk-text)', margin: 0 }}>Dashboard</h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--rdk-text-secondary)', marginTop: 4 }}>Welcome back, John. Here is what is happening today.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={() => toast('Dashboard data refreshed', 'info')}>&#x21BB; Sync</Button>
          <Button size="sm" onClick={() => toast('Report exported as PDF', 'success')}>&#x2197; Export</Button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Revenue', value: '$128,430', change: '14.5% vs last month', up: true },
          { label: 'Active Users', value: '2,847', change: '8.2% vs last month', up: true },
          { label: 'Orders', value: '1,342', change: '3.1% vs last month', up: false },
          { label: 'Conversion Rate', value: '3.24%', change: '0.8% vs last month', up: true },
          { label: 'Avg. Order Value', value: '$95.60', change: '2.4% vs last month', up: true },
          { label: 'Support Tickets', value: '24', change: '12% vs last month', up: false },
        ].map((s) => (
          <div key={s.label} style={{ background: 'var(--rdk-card)', border: '1px solid var(--rdk-border)', borderRadius: 'var(--rdk-radius)', padding: '16px 20px', transition: 'background var(--rdk-transition), border-color var(--rdk-transition)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--rdk-text-secondary)', marginBottom: 6, fontWeight: 500 }}>{s.label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--rdk-text)', marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', color: s.up ? 'var(--rdk-success)' : 'var(--rdk-error)', fontWeight: 500 }}>{s.up ? '\u2191' : '\u2193'} {s.change}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 24 }}>
        <Card title="Revenue Overview" subtitle="Monthly revenue for the current year" padding>
          <BarChart data={[28, 35, 42, 38, 55, 62, 58, 70, 78, 85, 92, 100]} labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']} height={220} />
        </Card>
        <Card title="Recent Activity" padding>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {activities.slice(0, 5).map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--rdk-surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '1rem' }}>{a.type === 'order' ? '\u{1F4E6}' : a.type === 'user' ? '\u{1F464}' : a.type === 'refund' ? '\u{1F504}' : a.type === 'system' ? '\u{2699}\u{FE0F}' : a.type === 'upgrade' ? '\u{2B06}' : a.type === 'security' ? '\u{1F512}' : '\u{2753}'}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--rdk-text)' }}><strong>{a.user}</strong> {a.action}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--rdk-text-secondary)', marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
          <Button fullWidth variant="ghost" size="sm" style={{ marginTop: 12 }} onClick={() => toast('All activity loaded', 'info')}>View all activity</Button>
        </Card>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <Card title="Sales by Channel" padding>
          {[
            { label: 'Direct', pct: 42, color: 'var(--rdk-primary)' },
            { label: 'Organic Search', pct: 28, color: 'var(--rdk-success)' },
            { label: 'Social Media', pct: 15, color: 'var(--rdk-info)' },
            { label: 'Email', pct: 10, color: 'var(--rdk-warning)' },
            { label: 'Referral', pct: 5, color: 'var(--rdk-error)' },
          ].map((item) => (
            <div key={item.label} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 6 }}>
                <span style={{ color: 'var(--rdk-text)' }}>{item.label}</span>
                <span style={{ color: 'var(--rdk-text-secondary)', fontWeight: 600 }}>{item.pct}%</span>
              </div>
              <div style={{ height: 8, background: 'var(--rdk-surface-hover)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: `${item.pct}%`, height: '100%', background: item.color, borderRadius: 4, transition: 'width 0.6s ease' }} />
              </div>
            </div>
          ))}
        </Card>
        <Card title="Top Products" padding>
          {[
            { rank: 1, name: 'MacBook Pro 14"', units: 187, revenue: '$45,200', growth: '+12%', up: true },
            { rank: 2, name: 'iPhone 16 Pro', units: 312, revenue: '$38,100', growth: '+8%', up: true },
            { rank: 3, name: 'iPad Air M2', units: 98, revenue: '$21,500', growth: '-3%', up: false },
            { rank: 4, name: 'AirPods Pro 2', units: 445, revenue: '$18,900', growth: '+23%', up: true },
            { rank: 5, name: 'Apple Watch Ultra', units: 76, revenue: '$12,400', growth: '+5%', up: true },
          ].map((p) => (
            <div key={p.rank} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: p.rank < 5 ? '1px solid var(--rdk-border)' : 'none' }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--rdk-surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.85rem', fontWeight: 700, color: 'var(--rdk-text-secondary)' }}>{String(p.rank).padStart(2, '0')}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--rdk-text)' }}>{p.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--rdk-text-secondary)' }}>{p.units} units</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--rdk-text)' }}>{p.revenue}</div>
                <div style={{ fontSize: '0.75rem', color: p.up ? 'var(--rdk-success)' : 'var(--rdk-error)' }}>{p.growth}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}

function UsersPage() {
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [modal, setModal] = useState<{ type: 'add' | 'edit'; user?: User } | null>(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'Viewer', department: 'Engineering', status: 'Active' });

  function openAdd() { setForm({ name: '', email: '', role: 'Viewer', department: 'Engineering', status: 'Active' }); setModal({ type: 'add' }); }

  function openEdit(u: User) { setForm({ name: u.name, email: u.email, role: u.role, department: u.department, status: u.status }); setModal({ type: 'edit', user: u }); }

  function save() {
    if (!form.name.trim() || !form.email.trim()) { toast('Name and email are required', 'error'); return; }
    if (modal?.type === 'add') {
      const id = Math.max(...users.map((u) => u.id), 0) + 1;
      setUsers([...users, { id, ...form, joined: new Date().toISOString().slice(0, 10) }]);
      toast('User added successfully', 'success');
    } else if (modal?.type === 'edit' && modal.user) {
      setUsers(users.map((u) => u.id === modal.user!.id ? { ...u, ...form } : u));
      toast('User updated', 'success');
    }
    setModal(null);
  }

  function remove(u: User) { setUsers(users.filter((x) => x.id !== u.id)); toast('User removed', 'info'); }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--rdk-text)', margin: 0 }}>Users</h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--rdk-text-secondary)', marginTop: 4 }}>Manage your team members and their roles.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={() => toast('CSV imported with 12 users', 'success')}>Import</Button>
          <Button size="sm" onClick={openAdd}>+ Add User</Button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Users', value: String(users.length), color: 'var(--rdk-primary)' },
          { label: 'Active', value: String(users.filter((u) => u.status === 'Active').length), color: 'var(--rdk-success)' },
          { label: 'Pending', value: String(users.filter((u) => u.status === 'Pending').length), color: 'var(--rdk-warning)' },
          { label: 'Inactive', value: String(users.filter((u) => u.status === 'Inactive').length), color: 'var(--rdk-error)' },
        ].map((s) => (
          <Card key={s.label} padding style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--rdk-text-secondary)' }}>{s.label}</div>
          </Card>
        ))}
      </div>
      <Card padding>
        <Table
          columns={[
            { key: 'name', header: 'Name', render: (row: Record<string, unknown>) => (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar name={String(row.name)} />
                <span>{String(row.name)}</span>
              </div>
            )},
            { key: 'email', header: 'Email' },
            { key: 'role', header: 'Role' },
            { key: 'department', header: 'Department' },
            { key: 'status', header: 'Status', render: (row: Record<string, unknown>) => <StatusBadge status={String(row.status)} /> },
            { key: 'joined', header: 'Joined' },
            { key: 'actions', header: '', render: (_r: Record<string, unknown>, i: number) => {
              const u = users[i];
              return (
                <div style={{ display: 'flex', gap: 4 }}>
                  <Button size="sm" variant="ghost" onClick={() => openEdit(u)}>Edit</Button>
                  <Button size="sm" variant="ghost" onClick={() => remove(u)}>Delete</Button>
                </div>
              );
            }},
          ]}
          data={users as unknown as Record<string, unknown>[]}
        />
      </Card>
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.type === 'add' ? 'Add User' : 'Edit User'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Field label="Name"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" /></Field>
          <Field label="Email"><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" /></Field>
          <Field label="Role">
            <Select options={['Admin', 'Editor', 'Viewer']} value={form.role} onChange={(v) => setForm({ ...form, role: v })} />
          </Field>
          <Field label="Department">
            <Select options={['Engineering', 'Marketing', 'Design', 'Support', 'Finance', 'Product']} value={form.department} onChange={(v) => setForm({ ...form, department: v })} />
          </Field>
          <Field label="Status">
            <Select options={['Active', 'Pending', 'Inactive']} value={form.status} onChange={(v) => setForm({ ...form, status: v })} />
          </Field>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
            <Button onClick={save}>{modal?.type === 'add' ? 'Add User' : 'Save'}</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function OrdersPage() {
  const { toast } = useToast();
  const [orders] = useState<Order[]>(initialOrders);
  const [selected, setSelected] = useState<Order | null>(null);

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--rdk-text)', margin: 0 }}>Orders</h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--rdk-text-secondary)', marginTop: 4 }}>Track and manage all orders.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Orders', value: String(orders.length), color: 'var(--rdk-text)' },
          { label: 'Shipped', value: String(orders.filter((o) => o.status === 'Shipped').length), color: 'var(--rdk-success)' },
          { label: 'Processing', value: String(orders.filter((o) => o.status === 'Processing').length), color: 'var(--rdk-primary)' },
          { label: 'Pending', value: String(orders.filter((o) => o.status === 'Pending').length), color: 'var(--rdk-warning)' },
          { label: 'Cancelled', value: String(orders.filter((o) => o.status === 'Cancelled').length), color: 'var(--rdk-error)' },
        ].map((s) => (
          <Card key={s.label} padding style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--rdk-text-secondary)' }}>{s.label}</div>
          </Card>
        ))}
      </div>
      <Card padding>
        <Table
          columns={[
            { key: 'id', header: 'Order ID', width: '110px' },
            { key: 'customer', header: 'Customer' },
            { key: 'product', header: 'Product' },
            { key: 'amount', header: 'Amount', width: '100px' },
            { key: 'date', header: 'Date', width: '120px' },
            { key: 'payment', header: 'Payment', width: '100px', render: (row: Record<string, unknown>) => <StatusBadge status={String(row.payment)} /> },
            { key: 'status', header: 'Status', width: '110px', render: (row: Record<string, unknown>) => <StatusBadge status={String(row.status)} /> },
            { key: 'actions', header: '', width: '80px', render: (row: Record<string, unknown>) => (
              <Button size="sm" variant="ghost" onClick={() => setSelected(orders.find((o) => o.id === row.id) || null)}>View</Button>
            )},
          ]}
          data={orders as unknown as Record<string, unknown>[]}
        />
      </Card>
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Order ${selected?.id || ''}`}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['Customer', selected.customer],
              ['Product', selected.product],
              ['Amount', selected.amount],
              ['Date', selected.date],
              ['Payment', selected.payment],
              ['Status', selected.status],
            ].map(([label, value]) => (
              <div key={String(label)} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--rdk-border)' }}>
                <span style={{ color: 'var(--rdk-text-secondary)', fontSize: '0.85rem' }}>{label}</span>
                <span style={{ color: 'var(--rdk-text)', fontSize: '0.85rem', fontWeight: 500 }}>{value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
              <Button variant="secondary" onClick={() => toast('Invoice downloaded as PDF', 'success')}>Download Invoice</Button>
              <Button onClick={() => { setSelected(null); toast('Order status updated', 'success'); }}>Mark as Shipped</Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

function ProductsPage() {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [modal, setModal] = useState<{ type: 'add' | 'edit'; product?: Product } | null>(null);
  const [form, setForm] = useState({ name: '', emoji: '\u{1F4F1}', category: 'Audio', price: '$', stock: 0, status: 'Active' });

  function openAdd() { setForm({ name: '', emoji: '\u{1F4F1}', category: 'Audio', price: '$', stock: 0, status: 'Active' }); setModal({ type: 'add' }); }

  function openEdit(p: Product) { setForm({ name: p.name, emoji: p.emoji, category: p.category, price: p.price, stock: p.stock, status: p.status }); setModal({ type: 'edit', product: p }); }

  function save() {
    if (!form.name.trim()) { toast('Product name is required', 'error'); return; }
    if (modal?.type === 'add') {
      const id = Math.max(...products.map((p) => p.id), 0) + 1;
      setProducts([...products, { id, ...form, sales: 0, revenue: '$0' }]);
      toast('Product added successfully', 'success');
    } else if (modal?.type === 'edit' && modal.product) {
      setProducts(products.map((p) => p.id === modal.product!.id ? { ...p, ...form, sales: p.sales, revenue: p.revenue } : p));
      toast('Product updated', 'success');
    }
    setModal(null);
  }

  function remove(p: Product) { setProducts(products.filter((x) => x.id !== p.id)); toast('Product removed', 'info'); }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--rdk-text)', margin: 0 }}>Products</h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--rdk-text-secondary)', marginTop: 4 }}>Manage your product catalog. {products.length} items.</p>
        </div>
        <Button onClick={openAdd}>+ Add Product</Button>
      </div>
      <Card padding>
        <Table
          columns={[
            { key: 'name', header: 'Product Name', render: (row: Record<string, unknown>) => (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--rdk-surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>{String(row.emoji)}</div>
                <span style={{ fontWeight: 500 }}>{String(row.name)}</span>
              </div>
            )},
            { key: 'category', header: 'Category' },
            { key: 'price', header: 'Price', width: '100px' },
            { key: 'stock', header: 'Stock', width: '80px' },
            { key: 'sales', header: 'Sales', width: '80px' },
            { key: 'revenue', header: 'Revenue', width: '120px' },
            { key: 'status', header: 'Status', width: '110px', render: (row: Record<string, unknown>) => <StatusBadge status={String(row.status)} /> },
            { key: 'actions', header: '', width: '120px', render: (_r: Record<string, unknown>, i: number) => {
              const p = products[i];
              return (
                <div style={{ display: 'flex', gap: 4 }}>
                  <Button size="sm" variant="ghost" onClick={() => openEdit(p)}>Edit</Button>
                  <Button size="sm" variant="ghost" onClick={() => remove(p)}>Delete</Button>
                </div>
              );
            }},
          ]}
          data={products as unknown as Record<string, unknown>[]}
        />
      </Card>
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.type === 'add' ? 'Add Product' : 'Edit Product'} wide>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Field label="Product Name"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Product name" /></Field>
          <Field label="Emoji"><Input value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} placeholder={'\u{1F4F1}'} /></Field>
          <Field label="Category">
            <Select options={['Audio', 'Laptops', 'Phones', 'Tablets', 'Wearables', 'Desktops', 'Monitors']} value={form.category} onChange={(v) => setForm({ ...form, category: v })} />
          </Field>
          <Field label="Price"><Input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="$199" /></Field>
          <Field label="Stock"><Input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} /></Field>
          <Field label="Status">
            <Select options={['Active', 'Low Stock', 'Out of Stock']} value={form.status} onChange={(v) => setForm({ ...form, status: v })} />
          </Field>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 }}>
          <Button variant="secondary" onClick={() => setModal(null)}>Cancel</Button>
          <Button onClick={save}>{modal?.type === 'add' ? 'Add Product' : 'Save Changes'}</Button>
        </div>
      </Modal>
    </>
  );
}

function SettingsPage() {
  const { toast } = useToast();
  const [name, setName] = useState('John');
  const [last, setLast] = useState('Doe');
  const [email, setEmail] = useState('john@example.com');

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--rdk-text)', margin: 0 }}>Settings</h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--rdk-text-secondary)', marginTop: 4 }}>Manage your account and application preferences.</p>
      </div>
      <div style={{ display: 'grid', gap: 24, maxWidth: 720 }}>
        <Card title="Profile Information" padding>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Field label="First Name"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
              <Field label="Last Name"><Input value={last} onChange={(e) => setLast(e.target.value)} /></Field>
            </div>
            <Field label="Email"><Input value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            <Button onClick={() => toast('Profile updated successfully', 'success')}>Save Changes</Button>
          </div>
        </Card>
        <Card title="Notifications" padding>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'Email notifications', desc: 'Receive email updates about orders' },
              { label: 'Push notifications', desc: 'Get push notifications in the browser' },
              { label: 'Weekly digest', desc: 'Receive a weekly summary of activity' },
            ].map((n) => (
              <div key={n.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0' }}>
                <div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--rdk-text)' }}>{n.label}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--rdk-text-secondary)' }}>{n.desc}</div>
                </div>
                <div style={{ width: 42, height: 24, borderRadius: 12, background: 'var(--rdk-primary)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, right: 3 }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Danger Zone" padding>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.9rem', color: 'var(--rdk-text)' }}>Delete Account</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--rdk-text-secondary)' }}>Permanently delete your account and all data.</div>
            </div>
            <Button variant="danger" onClick={() => toast('Account deletion request submitted', 'error')}>Delete</Button>
          </div>
        </Card>
      </div>
    </>
  );
}

function AnalyticsPage() {
  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--rdk-text)', margin: 0 }}>Analytics</h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--rdk-text-secondary)', marginTop: 4 }}>Deep dive into your performance metrics.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        <Widget title="Page Views" value="284,390" trend="up" trendValue="+18.2%" variant="primary"
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>}
        />
        <Widget title="Sessions" value="142,802" trend="up" trendValue="+12.4%" variant="success"
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>}
        />
        <Widget title="Bounce Rate" value="32.1%" trend="down" trendValue="-4.5%" variant="warning"
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>}
        />
        <Widget title="Avg. Duration" value="4m 32s" trend="up" trendValue="+8.1%" variant="info"
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <ChartWrapper title="Traffic Overview" aspectRatio={2}>
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: 180, overflow: 'visible' }}>
            {(() => { const d = [30,45,38,55,62,48,70,65,80,72,85,78,90,82,95,88,75,92,85,78]; const max=Math.max(...d); const w=100; const h=100; const pts=d.map((v,i)=>`${(i/(d.length-1))*w},${h-(v/max)*h}`).join(' '); return <><polyline fill="none" stroke="var(--rdk-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={pts} />{d.map((v,i)=>{const x=(i/(d.length-1))*w;const y=h-(v/max)*h;return <circle key={i} cx={x} cy={y} r="2.5" fill="var(--rdk-primary)" stroke="#fff" strokeWidth="1.5"/>})}</> })()}
          </svg>
        </ChartWrapper>
        <ChartWrapper title="Conversion Funnel" aspectRatio={2}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: '100%', padding: '0 8px' }}>
            {[
              { label: 'Visitors', value: 28439 },
              { label: 'Leads', value: 8532 },
              { label: 'Sign-ups', value: 3413 },
              { label: 'Purchases', value: 1342 },
              { label: 'Retained', value: 872 },
            ].map((s, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--rdk-text-secondary)', fontWeight: 600, textAlign: 'center' }}>{s.label}</span>
                <div style={{ width: '100%', height: `${(s.value / 28439) * 100}%`, background: 'var(--rdk-primary)', borderRadius: '4px 4px 0 0', opacity: 1 - (i * 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 24 }}>
                  <span style={{ fontSize: '0.7rem', color: '#fff', fontWeight: 700 }}>{s.value.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </ChartWrapper>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <Card title="Traffic Sources" padding>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { src: 'Google', pct: 45, visits: '127,976' },
              { src: 'Direct', pct: 25, visits: '71,098' },
              { src: 'Twitter', pct: 12, visits: '34,127' },
              { src: 'LinkedIn', pct: 8, visits: '22,751' },
              { src: 'GitHub', pct: 6, visits: '17,063' },
              { src: 'Other', pct: 4, visits: '11,375' },
            ].map((s) => (
              <div key={s.src} style={{ padding: 12, background: 'var(--rdk-surface-hover)', borderRadius: 8 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--rdk-text)', marginBottom: 4 }}>{s.src}</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--rdk-primary)', marginBottom: 2 }}>{s.pct}%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--rdk-text-secondary)' }}>{s.visits} visits</div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Demographics" padding>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { age: '18-24', pct: 22, color: 'var(--rdk-primary)' },
              { age: '25-34', pct: 38, color: 'var(--rdk-success)' },
              { age: '35-44', pct: 24, color: 'var(--rdk-info)' },
              { age: '45-54', pct: 11, color: 'var(--rdk-warning)' },
              { age: '55+', pct: 5, color: 'var(--rdk-error)' },
            ].map((g) => (
              <div key={g.age}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 4 }}>
                  <span style={{ color: 'var(--rdk-text)' }}>{g.age}</span>
                  <span style={{ color: 'var(--rdk-text-secondary)' }}>{g.pct}%</span>
                </div>
                <div style={{ height: 6, background: 'var(--rdk-surface-hover)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${g.pct}%`, height: '100%', background: g.color, borderRadius: 3 }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

function ThemeToggle() {
  const { toggleMode, theme } = useTheme();
  return (
    <Button size="sm" variant="ghost" onClick={toggleMode} style={{ fontSize: '1.1rem', padding: '6px 10px' }}>
      {theme.mode === 'light' ? '\u{1F319}' : '\u{2600}\u{FE0F}'}
    </Button>
  );
}

const sidebarSections = [
  { label: 'Main', items: [
    { id: 'dashboard', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg> },
    { id: 'analytics', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>, badge: 3 },
  ]},
  { label: 'Management', items: [
    { id: 'users', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg> },
    { id: 'orders', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18" /><path d="M16 10a4 4 0 01-8 0" /></svg>, badge: 8 },
    { id: 'products', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg> },
  ]},
  { label: 'System', items: [
    { id: 'settings', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" /></svg> },
  ]},
];

export function Demo() {
  const { theme } = useTheme();
  const { toast } = useToast();
  const [page, setPage] = useState<Page>('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = sidebarSections.flatMap((section) => [
    { divider: true, label: section.label },
    ...section.items.map((item) => ({
      label: item.id.charAt(0).toUpperCase() + item.id.slice(1),
      icon: item.icon,
      badge: (item as { badge?: number }).badge,
      active: page === item.id,
      onClick: () => setPage(item.id as Page),
    })),
  ]);

  return (
    <div data-theme={theme.mode}>
      <Layout
        sidebarCollapsed={collapsed}
        sidebar={
          <Sidebar
            items={menuItems}
            collapsed={collapsed}
            onToggle={() => setCollapsed((c) => !c)}
            logo={
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--rdk-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                {!collapsed && <span>Dashboard Kit</span>}
              </span>
            }
          />
        }
        navbar={
          <Navbar
            title={page.charAt(0).toUpperCase() + page.slice(1)}
            user={{ name: 'John Doe' }}
            actions={
              <>
                <Button size="sm" variant="ghost" onClick={() => toast('No new notifications', 'info')}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" /></svg>
                </Button>
                <ThemeToggle />
              </>
            }
            onMenuClick={() => setCollapsed((c) => !c)}
          />
        }
      >
        {page === 'dashboard' && <DashboardPage />}
        {page === 'analytics' && <AnalyticsPage />}
        {page === 'users' && <UsersPage />}
        {page === 'orders' && <OrdersPage />}
        {page === 'products' && <ProductsPage />}
        {page === 'settings' && <SettingsPage />}
      </Layout>
    </div>
  );
}
