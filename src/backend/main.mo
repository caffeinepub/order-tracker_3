import Text "mo:core/Text";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Order = {
    billNumber : Text;
    customerName : Text;
    customerPhone : Text;
    destination : Text;
    orderDate : Text;
    status : Text;
  };

  var orders = Map.fromIter<Text, Order>([
    (
      "BN001",
      {
        billNumber = "BN001";
        customerName = "John Doe";
        customerPhone = "1234567890";
        destination = "NYC";
        orderDate = "2023-06-01";
        status = "PO Received";
      },
    ),
    (
      "BN002",
      {
        billNumber = "BN002";
        customerName = "Jane Smith";
        customerPhone = "1987654321";
        destination = "LA";
        orderDate = "2023-06-02";
        status = "Invoice Generated";
      },
    ),
    (
      "BN003",
      {
        billNumber = "BN003";
        customerName = "Alice Johnson";
        customerPhone = "9876543210";
        destination = "Chicago";
        orderDate = "2023-06-03";
        status = "Ready for Dispatch";
      },
    ),
    (
      "BN004",
      {
        billNumber = "BN004";
        customerName = "Bob Williams";
        customerPhone = "0123456789";
        destination = "Houston";
        orderDate = "2023-06-04";
        status = "Shipped";
      },
    ),
    (
      "BN005",
      {
        billNumber = "BN005";
        customerName = "Charlie Brown";
        customerPhone = "1239876540";
        destination = "Phoenix";
        orderDate = "2023-06-05";
        status = "PO Received";
      },
    ),
    (
      "BN006",
      {
        billNumber = "BN006";
        customerName = "Detlef Muller";
        customerPhone = "9873216540";
        destination = "Las Vegas";
        orderDate = "2023-06-06";
        status = "Invoice Generated";
      },
    ),
    (
      "BN007",
      {
        billNumber = "BN007";
        customerName = "Elise Dupont";
        customerPhone = "7894561203";
        destination = "San Francisco";
        orderDate = "2023-06-07";
        status = "Ready for Dispatch";
      },
    ),
    (
      "BN008",
      {
        billNumber = "BN008";
        customerName = "Frank Garcia";
        customerPhone = "4567891230";
        destination = "Seattle";
        orderDate = "2023-06-08";
        status = "Shipped";
      },
    ),
    (
      "BN009",
      {
        billNumber = "BN009";
        customerName = "Gina Fernandez";
        customerPhone = "4561237890";
        destination = "Denver";
        orderDate = "2023-06-09";
        status = "PO Received";
      },
    ),
    (
      "BN010",
      {
        billNumber = "BN010";
        customerName = "Hans Schmidt";
        customerPhone = "9871234560";
        destination = "Dallas";
        orderDate = "2023-06-10";
        status = "Invoice Generated";
      },
    ),
  ].values());

  public shared ({ caller }) func addOrder(order : Order) : async () {
    if (orders.containsKey(order.billNumber)) {
      Runtime.trap("Bill number already exists!");
    };
    orders.add(order.billNumber, order);
  };

  public shared ({ caller }) func updateOrderStatus(billNumber : Text, newStatus : Text) : async () {
    switch (orders.get(billNumber)) {
      case (null) { Runtime.trap("Order does not exist!") };
      case (?order) {
        let updatedOrder = {
          order with
          status = newStatus;
        };
        orders.add(billNumber, updatedOrder);
      };
    };
  };

  public shared ({ caller }) func updateOrder(order : Order) : async () {
    switch (orders.get(order.billNumber)) {
      case (null) { Runtime.trap("Order does not exist!") };
      case (_) {
        orders.add(order.billNumber, order);
      };
    };
  };

  public shared ({ caller }) func deleteOrder(billNumber : Text) : async () {
    switch (orders.get(billNumber)) {
      case (null) { Runtime.trap("Order does not exist!") };
      case (_) {
        orders.remove(billNumber);
      };
    };
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    orders.values().toArray();
  };

  public query ({ caller }) func getOrder(orderId : Text) : async Order {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order does not exist!") };
      case (?order) { order };
    };
  };
};
