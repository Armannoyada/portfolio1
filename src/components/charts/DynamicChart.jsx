import { useNavigate } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useStore } from '@/store/useStore';
import { parseYear } from '@/lib/utils';

const COLORS = ['#5A5DF0', '#F48AFF', '#6366F1', '#EC4899', '#8B5CF6', '#F59E0B', '#10B981', '#3B82F6'];

// Custom Tooltip
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white/90 backdrop-blur-md border border-white/60 rounded-lg p-3 shadow-glass">
        <p className="font-heading font-semibold text-text-main">{data.title}</p>
        <p className="text-sm text-text-secondary">{data.year || data.name}</p>
        <p className="text-sm font-medium text-primary">Level: {data.level}</p>
      </div>
    );
  }
  return null;
};

export function DynamicChart({ data, category, onDataPointClick, height = 300 }) {
  const { selectedChartType } = useStore();
  const navigate = useNavigate();

  // Transform data for different chart types
  const chartData = data.map((item) => ({
    ...item,
    year: parseYear(item.start),
    name: item.title.length > 20 ? item.title.substring(0, 20) + '...' : item.title,
  }));

  const handleClick = (data) => {
    if (onDataPointClick) {
      onDataPointClick(data);
    } else {
      navigate(`/detail/${category}/${data.id}`);
    }
  };

  // Area Chart
  if (selectedChartType === 'area') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData} onClick={(e) => e && e.activePayload && handleClick(e.activePayload[0].payload)}>
          <defs>
            <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#5A5DF0" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#F48AFF" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="year" stroke="#6F7286" style={{ fontSize: '12px' }} />
          <YAxis stroke="#6F7286" style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="level"
            stroke="#5A5DF0"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorLevel)"
            cursor="pointer"
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  // Bar Chart
  if (selectedChartType === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={chartData} onClick={(e) => e && e.activePayload && handleClick(e.activePayload[0].payload)}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="year" stroke="#6F7286" style={{ fontSize: '12px' }} />
          <YAxis stroke="#6F7286" style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="level" fill="#5A5DF0" radius={[8, 8, 0, 0]} cursor="pointer">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // Line Chart
  if (selectedChartType === 'line') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chartData} onClick={(e) => e && e.activePayload && handleClick(e.activePayload[0].payload)}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="year" stroke="#6F7286" style={{ fontSize: '12px' }} />
          <YAxis stroke="#6F7286" style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="level"
            stroke="#5A5DF0"
            strokeWidth={3}
            dot={{ fill: '#F48AFF', r: 6 }}
            activeDot={{ r: 8 }}
            cursor="pointer"
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  // Pie Chart
  if (selectedChartType === 'pie') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={height / 3}
            fill="#8884d8"
            dataKey="level"
            onClick={(data) => handleClick(data)}
            cursor="pointer"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  // Radar Chart
  if (selectedChartType === 'radar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <RadarChart cx="50%" cy="50%" outerRadius={height / 3} data={chartData}>
          <PolarGrid stroke="#E5E7EB" />
          <PolarAngleAxis dataKey="name" style={{ fontSize: '11px' }} stroke="#6F7286" />
          <PolarRadiusAxis stroke="#6F7286" style={{ fontSize: '10px' }} />
          <Radar
            name="Level"
            dataKey="level"
            stroke="#5A5DF0"
            fill="#5A5DF0"
            fillOpacity={0.6}
            cursor="pointer"
            onClick={(data) => handleClick(data)}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>
    );
  }

  return null;
}
