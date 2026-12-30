export interface SliderMetrics {
  viewportWidth: number;
  cardWidth: number;
  gap: number;
  step: number;
  maxOffset: number;
}

export function calculateSliderMetrics(
  viewportWidth: number,
  cardWidth: number,
  gap: number,
  count: number
): SliderMetrics {
  const step = cardWidth + gap;
  const maxOffset =
    count === 0
      ? 0
      : Math.max(0, (count - 1) * step + cardWidth - viewportWidth);

  return { viewportWidth, cardWidth, gap, step, maxOffset };
}
