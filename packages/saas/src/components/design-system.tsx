import type { ReactElement } from 'react';
import { useNavigate } from 'react-router';
import type { LinkProps } from '../design-systems/memphis/index.js';
import { Link as DesignSystemLink } from '../design-systems/memphis/index.js';

export { type ListItem } from '../design-systems/core/index.js';
export {
  Alert,
  AlertDialog,
  Application,
  Article,
  Banner,
  BlockQuote,
  Button,
  Checkbox,
  Code,
  Combobox,
  Comment,
  Complementary,
  ContentInfo,
  Definition,
  Dialog,
  Document,
  Emphasis,
  Feed,
  Figure,
  Grid,
  Heading,
  Image,
  List,
  ListBox,
  Log,
  Main,
  Mark,
  Marquee,
  Math,
  Menu,
  MenuBar,
  Meter,
  Navigation,
  Note,
  Paragraph,
  ProgressBar,
  RadioGroup,
  Region,
  Scrollbar,
  Search,
  SearchBox,
  Separator,
  SeparatorWidget,
  Slider,
  SpinButton,
  Status,
  Strong,
  Subscript,
  Suggestion,
  Superscript,
  Switch,
  Table,
  Tabs,
  Term,
  TextBox,
  Time,
  Timer,
  ToggleButton,
  Toolbar,
  Tooltip,
  Tree,
  TreeGrid,
} from '../design-systems/memphis/index.js';

export const Link = ({ href, ...props }: LinkProps): ReactElement => {
  const navigate = useNavigate();

  const handleClick = async (): Promise<void> => {
    try {
      await navigate(href);
    } catch {
      // Navigation failures are handled by the router.
    }
  };

  return (
    <DesignSystemLink
      href={href}
      preventDefault={!href.startsWith('https://')}
      {...props}
      onClick={(): void => {
        void handleClick();
      }}
    />
  );
};
