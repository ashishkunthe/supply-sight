import { gql } from "@apollo/client";

export const GET_KPIS = gql`
  query GetKpis($range: String!) {
    kpis(range: $range) {
      date
      stock
      demand
    }
  }
`;
