import { wire } from "lwc";
import { gql, graphql } from "lightning/graphql";
import Id from "@salesforce/user/Id";

export const QueryMixin = (BaseClass) => class extends BaseClass {
    userId = Id;
    
    @wire(graphql, {query: "$opportunityQuery", variables: ""})
    queryResult(response) {
        this.handleWiredData(response)
    }

    handleWiredData(response) {
        const { error, data } = response
    }

    /* 
        TODO: Finish rewriting this SOQL query into a GraphQL query:
        SELECT Id, Name, Owner.Name, Account.Name, DeliveryInstallationStatus__c, (SELECT Id FROM OpportunityLineItems), (SELECT Id, Subject FROM Tasks) FROM Opportunity
    */
    get opportunityQuery() {
        if(!this.userId) return;

        return gql`query OpportunityInfo($userId: ID!) {
        uiapi {
          query {
            Opportunity (where: { OwnerId: { eq: $userId } }) {
              edges {
                node {
                    Id
                    Name {
                        value
                        displayValue
                    }
                    Owner {
                        Name {
                            value
                        }
                    }
                    Account {
                        Name {
                            value
                        }
                    }
                    DeliveryInstallationStatus__c {
                        value
                    }
                    Tasks {
                        edges {
                            node {
                                Id
                                Subject {
                                    value
                                }
                            }
                        }
                    }
                }
              }
            }
          }
        }
        }`
    }
}