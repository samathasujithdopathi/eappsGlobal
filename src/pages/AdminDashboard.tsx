import React, { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { collection, query, onSnapshot, doc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Users, Activity, ShieldAlert, Database, DatabaseZap } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const qUsers = query(collection(db, 'users'));
    const unsubscribeUsers = onSnapshot(qUsers, (snapshot) => {
      const usersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(usersData);
    });

    return () => unsubscribeUsers();
  }, []);

  const getRoleColor = (role: string) => {
    switch(role) {
      case 'admin': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'manager': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'employee': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'customer': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  const handleSeedData = async () => {
    try {
      toast.loading('Seeding dummy data...');
      
      // Seed Orders
      const orders = [
        { id: 'ord_1', customerId: 'dummy_customer_1', serviceType: 'Digital Marketing', status: 'in-progress', details: 'Full SEO optimization and Meta Ads campaign for Q3.', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'ord_2', customerId: 'dummy_customer_1', serviceType: 'AI Automation', status: 'review', details: 'WhatsApp AI Chatbot for customer support.', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'ord_3', customerId: 'dummy_customer_2', serviceType: 'SaaS', status: 'pending', details: 'Custom Hospital Management System deployment.', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      ];

      for (const order of orders) {
        await setDoc(doc(db, 'orders', order.id), order);
      }

      // Seed Tasks
      const tasks = [
        { id: 'tsk_1', orderId: 'ord_1', assignedTo: 'dummy_employee_1', assignedBy: 'dummy_manager_1', status: 'in-progress', skillUsed: 'SEO, Meta Ads', toolsUsed: 'Ahrefs, Facebook Ads Manager', description: 'Keyword research and ad copy creation.', hoursWorked: 12, deliverables: [], feedback: '', rating: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 'tsk_2', orderId: 'ord_2', assignedTo: 'dummy_employee_1', assignedBy: 'dummy_manager_1', status: 'review', skillUsed: 'Botpress, OpenAI', toolsUsed: 'Make.com', description: 'Configured the WhatsApp business API and trained the RAG model.', hoursWorked: 25, deliverables: ['https://example.com/bot-demo'], feedback: '', rating: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      ];

      for (const task of tasks) {
        await setDoc(doc(db, 'tasks', task.id), task);
      }

      toast.dismiss();
      toast.success('Dummy data seeded successfully!');
    } catch (error) {
      console.error(error);
      toast.dismiss();
      toast.error('Failed to seed data');
    }
  };

  return (
    <DashboardLayout title="Super Admin Panel">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">System Overview</h2>
          <p className="text-zinc-400 mt-1">Full system control and user management.</p>
        </div>
        <Button onClick={handleSeedData} variant="outline" className="border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/10">
          <DatabaseZap className="mr-2 h-4 w-4" /> Seed Dummy Data
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-zinc-400">Total Users</CardTitle>
            <Users className="h-4 w-4 text-zinc-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{users.length}</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-zinc-400">System Status</CardTitle>
            <Activity className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-400">Healthy</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-zinc-400">Database</CardTitle>
            <Database className="h-4 w-4 text-zinc-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">Connected</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-zinc-400">Security Alerts</CardTitle>
            <ShieldAlert className="h-4 w-4 text-zinc-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">0</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle>User Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-zinc-800">
            <Table>
              <TableHeader className="bg-zinc-950/50">
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Name</TableHead>
                  <TableHead className="text-zinc-400">Email</TableHead>
                  <TableHead className="text-zinc-400">Role</TableHead>
                  <TableHead className="text-zinc-400">Joined</TableHead>
                  <TableHead className="text-right text-zinc-400">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="border-zinc-800 hover:bg-zinc-800/50">
                    <TableCell className="font-medium text-zinc-200">{user.displayName || 'N/A'}</TableCell>
                    <TableCell className="text-zinc-400">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getRoleColor(user.role)}>
                        {user.role.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-zinc-400">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white">
                        Edit Role
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {users.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-zinc-500">
                      No users found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
