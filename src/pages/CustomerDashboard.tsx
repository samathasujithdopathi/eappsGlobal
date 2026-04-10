import React, { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { Plus, Clock, CheckCircle2, FileText } from 'lucide-react';

export default function CustomerDashboard() {
  const { userData } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (!userData) return;
    
    const q = query(collection(db, 'orders'), where('customerId', '==', userData.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOrders(ordersData);
    });

    return () => unsubscribe();
  }, [userData]);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'in-progress': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'review': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'approved': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'completed': return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  return (
    <DashboardLayout title="Customer Portal">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Welcome, {userData?.displayName?.split(' ')[0] || 'Customer'}</h2>
          <p className="text-zinc-400 mt-1">Track your orders and review deliverables.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
          <Plus className="mr-2 h-4 w-4" /> New Order
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Active Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{orders.filter(o => o.status !== 'completed').length}</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{orders.filter(o => o.status === 'review').length}</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{orders.filter(o => o.status === 'completed').length}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="bg-zinc-900 border-zinc-800 mb-6">
          <TabsTrigger value="active" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white">Active Orders</TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white">Order History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="space-y-4">
          {orders.filter(o => o.status !== 'completed').length === 0 ? (
            <div className="text-center py-12 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/50">
              <FileText className="mx-auto h-12 w-12 text-zinc-600 mb-4" />
              <h3 className="text-lg font-medium text-zinc-200">No active orders</h3>
              <p className="text-zinc-400 mt-1">You don't have any active orders at the moment.</p>
              <Button className="mt-4 bg-white text-zinc-950 hover:bg-zinc-200">Start a Project</Button>
            </div>
          ) : (
            orders.filter(o => o.status !== 'completed').map(order => (
              <Card key={order.id} className="bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-colors">
                <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">{order.serviceType}</h3>
                      <Badge variant="outline" className={getStatusColor(order.status)}>
                        {order.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-zinc-400 line-clamp-2">{order.details}</p>
                    <div className="flex items-center gap-4 mt-4 text-xs text-zinc-500">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Ordered on {new Date(order.createdAt).toLocaleDateString()}</span>
                      <span>ID: {order.id.slice(0, 8)}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 w-full md:w-auto">
                    {order.status === 'review' && (
                      <Button className="bg-indigo-600 hover:bg-indigo-700 text-white w-full">Review Deliverables</Button>
                    )}
                    <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800 text-zinc-300 w-full">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
        
        <TabsContent value="history">
          {/* History content similar to active but filtered for completed */}
          <div className="text-center py-12 border border-dashed border-zinc-800 rounded-xl bg-zinc-900/50">
            <p className="text-zinc-400">No completed orders yet.</p>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
