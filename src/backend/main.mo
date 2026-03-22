import List "mo:core/List";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type Submission = {
    name : Text;
    email : Text;
    message : Text;
  };

  module Submission {
    public func compare(sub1 : Submission, sub2 : Submission) : Order.Order {
      switch (Text.compare(sub1.name, sub2.name)) {
        case (#equal) {
          switch (Text.compare(sub1.email, sub2.email)) {
            case (#equal) { Text.compare(sub1.message, sub2.message) };
            case (order) { order };
          };
        };
        case (order) { order };
      };
    };
  };

  let submissions = List.empty<Submission>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let submission : Submission = {
      name;
      email;
      message;
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    let submissionsArray = submissions.toArray();
    if (submissionsArray.isEmpty()) {
      Runtime.trap("No submissions found");
    };
    submissionsArray.sort();
  };
};
