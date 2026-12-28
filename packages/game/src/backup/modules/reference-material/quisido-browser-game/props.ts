import { type Type } from './type.js';

interface DrawImageSource {
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

interface AudioProps {
  readonly loop: boolean;
  readonly src: string;
  /** Zero to 100 */
  readonly volume: number;
}

/** Based on @see CanvasDrawImage['drawImage'] */
interface DrawImageProps extends DrawImageSource {
  readonly quality?: ResizeQuality | undefined;
  readonly source?: DrawImageSource | undefined;
  readonly src: string;
}

interface LayerProps {
  readonly height: number;
  readonly width: number;
  readonly x: number;
  readonly y: number;
}

interface Props {
  readonly [Type.Audio]: AudioProps;
  readonly [Type.DrawImage]: DrawImageProps;
  readonly [Type.Layer]: LayerProps;
  readonly [Type.Text]: TextProps;
}

interface TextProps {
  readonly children: string;
}

export { type AudioProps, type DrawImageProps, type DrawImageSource, type LayerProps, type Props, type TextProps };
