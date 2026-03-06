import { createBrowserRouter } from "react-router";
import Dashboard from "./pages/Dashboard";
import PurchaseRequisitionList from "./pages/purchase-requisition/PurchaseRequisitionList";
import PurchaseRequisitionForm from "./pages/purchase-requisition/PurchaseRequisitionForm";
import RequestForProposalList from "./pages/request-for-proposal/RequestForProposalList";
import RequestForProposalForm from "./pages/request-for-proposal/RequestForProposalForm";
import RequestForQuotationList from "./pages/request-for-quotation/RequestForQuotationList";
import RequestForQuotationForm from "./pages/request-for-quotation/RequestForQuotationForm";
import ProposalResponseList from "./pages/proposal-response/ProposalResponseList";
import ProposalResponseForm from "./pages/proposal-response/ProposalResponseForm";
import QuotationResponseList from "./pages/quotation-response/QuotationResponseList";
import QuotationResponseForm from "./pages/quotation-response/QuotationResponseForm";
import PurchaseOrderList from "./pages/purchase-order/PurchaseOrderList";
import PurchaseOrderForm from "./pages/purchase-order/PurchaseOrderForm";
import GoodReceivedList from "./pages/good-received/GoodReceivedList";
import GoodReceivedForm from "./pages/good-received/GoodReceivedForm";
import PurchaseInvoiceList from "./pages/purchase-invoice/PurchaseInvoiceList";
import PurchaseInvoiceForm from "./pages/purchase-invoice/PurchaseInvoiceForm";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Dashboard,
  },
  {
    path: "/purchase-requisition",
    Component: PurchaseRequisitionList,
  },
  {
    path: "/purchase-requisition/new",
    Component: PurchaseRequisitionForm,
  },
  {
    path: "/request-for-proposal",
    Component: RequestForProposalList,
  },
  {
    path: "/request-for-proposal/new",
    Component: RequestForProposalForm,
  },
  {
    path: "/request-for-quotation",
    Component: RequestForQuotationList,
  },
  {
    path: "/request-for-quotation/new",
    Component: RequestForQuotationForm,
  },
  {
    path: "/proposal-response",
    Component: ProposalResponseList,
  },
  {
    path: "/proposal-response/new",
    Component: ProposalResponseForm,
  },
  {
    path: "/quotation-response",
    Component: QuotationResponseList,
  },
  {
    path: "/quotation-response/new",
    Component: QuotationResponseForm,
  },
  {
    path: "/purchase-order",
    Component: PurchaseOrderList,
  },
  {
    path: "/purchase-order/new",
    Component: PurchaseOrderForm,
  },
  {
    path: "/good-received",
    Component: GoodReceivedList,
  },
  {
    path: "/good-received/new",
    Component: GoodReceivedForm,
  },
  {
    path: "/purchase-invoice",
    Component: PurchaseInvoiceList,
  },
  {
    path: "/purchase-invoice/new",
    Component: PurchaseInvoiceForm,
  },
]);
