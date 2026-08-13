import { Card, Collapse, Button } from "antd";
import { Link } from "react-router-dom";
import { ArrowLeftOutlined } from "@ant-design/icons";

const SellCarFAQ = () => {
  const items = [
    {
      key: "1",
      label: "How long does it take to sell my car?",
      children: (
        <p className="text-gray-700">
          Typically, the entire process takes 5-7 business days from listing to
          final handover. You can also expedite the process if needed.
        </p>
      ),
    },
    {
      key: "2",
      label: "What documents do I need to sell my car?",
      children: (
        <p className="text-gray-700">
          You will need your car registration, insurance documents, service
          history, and proof of ownership. We provide a complete checklist
          during the process.
        </p>
      ),
    },
    {
      key: "3",
      label: "How is my car valued?",
      children: (
        <p className="text-gray-700">
          Our expert team evaluates your car based on its condition, mileage,
          market demand, and current market prices. You'll get a fair market
          value assessment.
        </p>
      ),
    },
    {
      key: "4",
      label: "Do you buy cars with outstanding loans?",
      children: (
        <p className="text-gray-700">
          Yes, we can handle cars with outstanding loans. We'll coordinate with
          your lender to settle the outstanding amount from the sale proceeds.
        </p>
      ),
    },
    {
      key: "5",
      label: "What if I want to cancel the sale?",
      children: (
        <p className="text-gray-700">
          You can cancel the sale up until the final handover. However,
          cancellation charges may apply depending on the stage of the process.
        </p>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/sell">
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            size="large"
            className="mb-6"
          >
            Back to Home
          </Button>
        </Link>

        <Card className="shadow-lg">
          <h1 className="text-4xl font-bold text-green-900 mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 mb-6">
            Find answers to common questions about selling your car
          </p>

          <Collapse items={items} accordion />

          <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-bold text-gray-800 mb-2">
              Still have questions?
            </h3>
            <p className="text-gray-700 mb-4">
              Our support team is here to help!
            </p>
            <Button type="primary">Contact Support</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SellCarFAQ;
