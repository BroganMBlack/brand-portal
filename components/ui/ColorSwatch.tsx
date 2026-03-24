import CopyButton from "./CopyButton";
import type { ColorValue } from "@/lib/types";

interface ColorSwatchProps {
  color: ColorValue;
  large?: boolean;
}

export default function ColorSwatch({ color, large = false }: ColorSwatchProps) {
  return (
    <div className="w-full space-y-4">
      <div
        className={`w-full rounded-xl ${large ? "h-48" : "h-24"}`}
        style={{ backgroundColor: color.hex }}
      />
      <div className="flex items-center gap-3">
        <span className="font-mono text-lg font-bold text-gray-900">
          {color.hex}
        </span>
        <CopyButton value={color.hex} label="Copy HEX" />
      </div>
      <dl className="space-y-1 text-sm text-gray-600">
        <div>
          <dt className="inline font-medium text-gray-900">RGB: </dt>
          <dd className="inline">{color.rgb}</dd>
        </div>
        {color.cmyk && (
          <div>
            <dt className="inline font-medium text-gray-900">CMYK: </dt>
            <dd className="inline">{color.cmyk}</dd>
          </div>
        )}
        {color.pantone && (
          <div>
            <dt className="inline font-medium text-gray-900">Pantone: </dt>
            <dd className="inline">{color.pantone}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
