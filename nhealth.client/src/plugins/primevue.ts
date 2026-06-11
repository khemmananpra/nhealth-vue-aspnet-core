import AccordionTab from "primevue/accordiontab";
import Column from "primevue/column";
import { App } from "vue";
import AutoComplete from "primevue/autocomplete";
import Calendar from "primevue/calendar";
import CascadeSelect from "primevue/cascadeselect";
import Checkbox from "primevue/checkbox";
import Chips from "primevue/chips";
import Chip from "primevue/chip";
import ColorPicker from "primevue/colorpicker";
import Dropdown from "primevue/dropdown";
import InputMask from "primevue/inputmask";
import InputNumber from "primevue/inputnumber";
import InputSwitch from "primevue/inputswitch";
import InputText from "primevue/inputtext";
import Knob from "primevue/knob";
import MultiSelect from "primevue/multiselect";
import Password from "primevue/password";
import RadioButton from "primevue/radiobutton";
import Rating from "primevue/rating";
import SelectButton from "primevue/selectbutton";
import Slider from "primevue/slider";
import Textarea from "primevue/textarea";
import ToggleButton from "primevue/togglebutton";
import TreeSelect from "primevue/treeselect";
import TriStateCheckbox from "primevue/tristatecheckbox";
import Button from "primevue/button";
import SpeedDial from "primevue/speeddial";
import SplitButton from "primevue/splitbutton";
import DataTable from "primevue/datatable";
import DataView from "primevue/dataview";
import OrderList from "primevue/orderlist";
import OrganizationChart from "primevue/organizationchart";
import Paginator from "primevue/paginator";
import PickList from "primevue/picklist";
import Tree from "primevue/tree";
import TreeTable from "primevue/treetable";
import Timeline from "primevue/timeline";
import VirtualScroller from "primevue/virtualscroller";
import Accordion from "primevue/accordion";
import Card from "primevue/card";
import DeferredContent from "primevue/deferredcontent";
import Divider from "primevue/divider";
import Fieldset from "primevue/fieldset";
import Panel from "primevue/panel";
import ScrollPanel from "primevue/scrollpanel";
import Splitter from "primevue/splitter";
import TabView from "primevue/tabview";
import Toolbar from "primevue/toolbar";
import ConfirmDialog from "primevue/confirmdialog";
import ConfirmPopup from "primevue/confirmpopup";
import Dialog from "primevue/dialog";
import DynamicDialog from "primevue/dynamicdialog";
import OverlayPanel from "primevue/overlaypanel";
import Sidebar from "primevue/sidebar";
import Tooltip from "primevue/tooltip";
import FileUpload from "primevue/fileupload";
import Breadcrumb from "primevue/breadcrumb";
import ContextMenu from "primevue/contextmenu";
import Dock from "primevue/dock";
import Menu from "primevue/menu";
import Menubar from "primevue/menubar";
import MegaMenu from "primevue/megamenu";
import PanelMenu from "primevue/panelmenu";
import Steps from "primevue/steps";
import TabMenu from "primevue/tabmenu";
import TieredMenu from "primevue/tieredmenu";
import Message from "primevue/message";
import InlineMessage from "primevue/inlinemessage";
import Toast from "primevue/toast";
import ToastService from "primevue/toastservice";
import Carousel from "primevue/carousel";
import Galleria from "primevue/galleria";
import Image from "primevue/image";
import Avatar from "primevue/avatar";
import Badge from "primevue/badge";
import BlockUI from "primevue/blockui";
import FocusTrap from "primevue/focustrap";
import Inplace from "primevue/inplace";
import ScrollTop from "primevue/scrolltop";
import Skeleton from "primevue/skeleton";
import ProgressBar from "primevue/progressbar";
import ProgressSpinner from "primevue/progressspinner";
import PrimeVue from "primevue/config";
import StyleClass from "primevue/styleclass";
import Tag from "primevue/tag";
import Terminal from "primevue/terminal";
import Chart from "primevue/chart";
import BadgeDirective from "primevue/badgedirective";
import Listbox from "primevue/listbox";
import ConfirmationService from "primevue/confirmationservice";
import TabPanel from "primevue/tabpanel";
import ColumnGroup from 'primevue/columngroup';   // optional
import Row from 'primevue/row';                   // optional

export function usePrimeVue(app: App<Element>) {
  app.directive("badge", BadgeDirective);
  // form
  app.component("AutoComplete", AutoComplete);
  app.component("Calendar", Calendar);
  app.component("CascadeSelect", CascadeSelect);
  app.component("Checkbox", Checkbox);
  app.component("Chips", Chips);
  app.component("ColorPicker", ColorPicker);
  app.component("Dropdown", Dropdown);
  // app.component("Editor", Editor);
  app.component("InputMask", InputMask);
  app.component("InputNumber", InputNumber);
  app.component("InputSwitch", InputSwitch);
  app.component("InputText", InputText);
  app.component("Knob", Knob);
  app.component("MultiSelect", MultiSelect);
  app.component("Password", Password);
  app.component("RadioButton", RadioButton);
  app.component("Rating", Rating);
  app.component("SelectButton", SelectButton);
  app.component("Slider", Slider);
  app.component("Textarea", Textarea);
  app.component("ToggleButton", ToggleButton);
  app.component("TreeSelect", TreeSelect);
  app.component("TriStateCheckbox", TriStateCheckbox);

  // button
  app.component("Button", Button);
  app.component("SpeedDial", SpeedDial);
  app.component("SplitButton", SplitButton);

  // data
  app.component("DataTable", DataTable);
  app.component("Column", Column);
  app.component("ColumnGroup", ColumnGroup);
  app.component("Row", Row);
  app.component("DataView", DataView);
  app.component("OrderList", OrderList);
  app.component("OrganizationChart", OrganizationChart);
  app.component("Paginator", Paginator);
  app.component("PickList", PickList);
  app.component("Tree", Tree);
  app.component("TreeTable", TreeTable);
  app.component("Timeline", Timeline);
  app.component("VirtualScroller", VirtualScroller);
  app.component("Listbox", Listbox);
  

  // panel
  app.component("Accordion", Accordion);
  app.component("AccordionTab", AccordionTab);
  app.component("Card", Card);
  app.component("DeferredContent", DeferredContent);
  app.component("Divider", Divider);
  app.component("Fieldset", Fieldset);
  app.component("Panel", Panel);
  app.component("ScrollPanel", ScrollPanel);
  app.component("Splitter", Splitter);
  app.component("TabView", TabView);
  app.component("TabPanel", TabPanel);
  app.component("Toolbar", Toolbar);

  // overlay
  app.component("ConfirmDialog", ConfirmDialog);
  app.component("ConfirmPopup", ConfirmPopup);
  app.component("Dialog", Dialog);
  app.component("DynamicDialog", DynamicDialog);
  app.component("OverlayPanel", OverlayPanel);
  app.component("Sidebar", Sidebar);
  app.directive("tooltip", Tooltip);

  // file
  app.component("FileUpload", FileUpload);

  // menu
  app.component("Breadcrumb", Breadcrumb);
  app.component("ContextMenu", ContextMenu);
  app.component("Dock", Dock);
  app.component("Menu", Menu);
  app.component("Menubar", Menubar);
  app.component("MegaMenu", MegaMenu);
  app.component("PanelMenu", PanelMenu);
  app.component("Steps", Steps);
  app.component("TabMenu", TabMenu);
  app.component("TieredMenu", TieredMenu);

  // messages
  app.component("Message", Message);
  app.component("InlineMessage", InlineMessage);
  app.component("Toast", Toast);

  // media
  app.component("Carousel", Carousel);
  app.component("Galleria", Galleria);
  app.component("Image", Image);

  // misc
  app.component("Avatar", Avatar);
  app.component("Badge", Badge);
  app.component("BlockUI", BlockUI);
  app.component("Chip", Chip);
  app.directive("FocusTrap", FocusTrap);
  app.component("Inplace", Inplace);
  app.component("ScrollTop", ScrollTop);
  app.component("Skeleton", Skeleton);
  app.component("ProgressBar", ProgressBar);
  app.component("ProgressSpinner", ProgressSpinner);
  app.use(PrimeVue, { ripple: true });
  app.use(ToastService);
  app.use(ConfirmationService);
  app.directive("styleclass", StyleClass);
  app.component("Tag", Tag);
  app.component("Terminal", Terminal);
  app.component("Chart", Chart);
}
