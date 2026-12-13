/**
 * @fileoverview
 *
 * This file was generated. Do not modify this file directly.
 */
import type { GlobalAttributes } from "../../global_attributes.ts";
import type { AnyProps } from "../../render.ts";
import { renderElement } from "../../render.ts";

/**
 * FeConvolveMatrixElementProps are the props for the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
 * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix>
 */
export interface FeConvolveMatrixElementProps extends GlobalAttributes {
  /**
   * `bias` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#bias>
   */
  bias?: string | undefined;
  /**
   * `divisor` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#divisor>
   */
  divisor?: string | undefined;
  /**
   * `edgeMode` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#edgeMode>
   */
  edgeMode?: string | undefined;
  /**
   * `in` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#in>
   */
  in?: string | undefined;
  /**
   * `kernelMatrix` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#kernelMatrix>
   */
  kernelMatrix?: string | undefined;
  /**
   * `kernelUnitLength` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#kernelUnitLength>
   * @deprecated
   */
  kernelUnitLength?: string | undefined;
  /**
   * `order` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#order>
   */
  order?: string | undefined;
  /**
   * `preserveAlpha` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#preserveAlpha>
   */
  preserveAlpha?: string | undefined;
  /**
   * `targetX` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#targetX>
   */
  targetX?: string | undefined;
  /**
   * `targetY` is an attribute of the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
   * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix#targetY>
   */
  targetY?: string | undefined;
}

/**
 * feConvolveMatrix renders the [`feConvolveMatrix`](https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix) element.
 * @see <https://developer.mozilla.org/docs/Web/SVG/Reference/Element/feConvolveMatrix>
 */
export function feConvolveMatrix(
  props?: FeConvolveMatrixElementProps,
  ...children: string[]
): string {
  return renderElement("feConvolveMatrix", props as AnyProps, false, children);
}
