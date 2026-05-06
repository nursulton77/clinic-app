import { Users, UserSquare, Calendar, CreditCard, TrendingUp, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

const stats = [
  {
    title: 'Jami Bemorlar',
    value: '2,451',
    icon: UserSquare,
    trend: '+12.5%',
    trendUp: true,
  },
  {
    title: 'Shifokorlar',
    value: '45',
    icon: Users,
    trend: '+2',
    trendUp: true,
  },
  {
    title: "Bugungi Qabullar",
    value: '84',
    icon: Calendar,
    trend: '-5.2%',
    trendUp: false,
  },
  {
    title: 'Oylik Daromad',
    value: '45.2M so\'m',
    icon: CreditCard,
    trend: '+8.1%',
    trendUp: true,
  },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Asosiy sahifa</h1>
        <p className="text-muted-foreground mt-1">Klinika boshqaruv tizimiga xush kelibsiz.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="overflow-hidden border-none shadow-md bg-gradient-to-br from-card to-card/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                index === 0 ? 'bg-blue-500/10 text-blue-500' :
                index === 1 ? 'bg-purple-500/10 text-purple-500' :
                index === 2 ? 'bg-amber-500/10 text-amber-500' :
                'bg-emerald-500/10 text-emerald-500'
              }`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
              <div className="flex items-center text-xs mt-2 font-medium">
                <span className={stat.trendUp ? 'text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-md flex items-center' : 'text-rose-500 bg-rose-500/10 px-1.5 py-0.5 rounded-md flex items-center'}>
                  {stat.trendUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <Activity className="w-3 h-3 mr-1" />}
                  {stat.trend}
                </span>
                <span className="text-muted-foreground ml-2">o'tgan oyga nisbatan</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-md">
          <CardHeader>
            <CardTitle>So'nggi faollik</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center items-center h-[350px] text-primary/60 bg-gradient-to-br from-primary/5 to-transparent rounded-xl border border-primary/10 border-dashed m-6 mt-0">
            Grafik maydoni
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-3 border-none shadow-md">
          <CardHeader>
            <CardTitle>Yaqinlashayotgan qabullar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center font-bold text-primary border border-primary/20 shadow-sm">
                    P{i}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-semibold leading-none text-foreground">Bemor {['Ozodjon S.', 'Javoxir M.', 'Dilnoza U.', 'Alisher J.'][i-1]}</p>
                    <p className="text-xs text-muted-foreground font-medium">Dr. Nursultan Yaxmudov • Umumiy ko'rik</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary ring-1 ring-inset ring-primary/20">
                      {8 + i}:00
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
