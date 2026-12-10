import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Line, Rect, Text as SvgText } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import { SeriesPoint } from '../utils/finance';

interface BarProps {
  data: SeriesPoint[];
  height?: number;
  showIncome?: boolean;
}

export function BarChart({ data, height = 170, showIncome = true }: BarProps) {
  const { colors, isDark } = useApp();
  const [w, setW] = useState(0);
  const max = Math.max(1, ...data.map((d) => Math.max(d.income, d.expense)));
  const chartH = height - 22;
  const slot = w / Math.max(1, data.length);
  const barW = Math.max(4, Math.min(16, slot / (showIncome ? 3 : 2)));
  const expenseColor = showIncome ? colors.danger : isDark ? '#7C75FF' : colors.primary;
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height }}>
      {w > 0 ? (
        <Svg width={w} height={height}>
          <Line x1={0} y1={chartH} x2={w} y2={chartH} stroke={colors.border} strokeWidth={1} />
          {data.map((d, i) => {
            const cx = slot * i + slot / 2;
            const hi = (d.income / max) * (chartH - 6);
            const he = (d.expense / max) * (chartH - 6);
            return (
              <G key={`${d.label}-${i}`}>
                {showIncome ? (
                  <Rect x={cx - barW - 1} y={chartH - hi} width={barW} height={hi} rx={4} fill={colors.accent} />
                ) : null}
                <Rect x={showIncome ? cx + 1 : cx - barW / 2} y={chartH - he} width={barW} height={he} rx={4} fill={expenseColor} />
                <SvgText x={cx} y={height - 5} fontSize={10.5} fill={colors.sub} textAnchor="middle">{d.label}</SvgText>
              </G>
            );
          })}
        </Svg>
      ) : null}
    </View>
  );
}

interface DonutProps {
  segments: { value: number; color: string }[];
  size?: number;
  stroke?: number;
  children?: React.ReactNode;
}

export function DonutChart({ segments, size = 168, stroke = 22, children }: DonutProps) {
  const { colors } = useApp();
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0);
  let offset = 0;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <G rotation={-90} origin={`${size / 2}, ${size / 2}`}>
          <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.track} strokeWidth={stroke} fill="none" />
          {total > 0
            ? segments.map((s, i) => {
                const len = (s.value / total) * circ;
                const el = (
                  <Circle
                    key={i}
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    stroke={s.color}
                    strokeWidth={stroke}
                    fill="none"
                    strokeDasharray={`${Math.max(0, len - 2)} ${circ - Math.max(0, len - 2)}`}
                    strokeDashoffset={-offset}
                  />
                );
                offset += len;
                return el;
              })
            : null}
        </G>
      </Svg>
      <View style={{ position: 'absolute', alignItems: 'center' }}>{children}</View>
    </View>
  );
}
