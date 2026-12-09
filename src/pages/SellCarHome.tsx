import { Card, Button } from "antd";
import { Link } from "react-router-dom";

const SellCarHome = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg mb-6">
          <h1 className="text-4xl font-bold text-green-900 mb-4">
            Sell Your Car With Us
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            Get the best value for your car in just a few simple steps. Our
            expert team will help you through the entire process.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-3xl mb-2">📋</div>
              <h3 className="font-bold text-gray-800">Step 1: List Your Car</h3>
              <p className="text-sm text-gray-600 mt-2">
                Provide basic details about your vehicle
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-3xl mb-2">📸</div>
              <h3 className="font-bold text-gray-800">Step 2: Upload Photos</h3>
              <p className="text-sm text-gray-600 mt-2">
                Add high-quality images of your car
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-3xl mb-2">💰</div>
              <h3 className="font-bold text-gray-800">Step 3: Get Offer</h3>
              <p className="text-sm text-gray-600 mt-2">
                Receive the best offers for your vehicle
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="primary" size="large" className="px-8">
              Start Selling Now
            </Button>
            <Link to="/sell/faq">
              <Button size="large" className="px-8">
                View FAQ
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SellCarHome;
