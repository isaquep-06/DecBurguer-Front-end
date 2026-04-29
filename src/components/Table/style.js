import styled from "styled-components";

export const Root = styled.table`
    min-width: 55%;
    max-width: 70%;
    border-collapse: separate; 
    border-spacing: 0;        
    background-color: #ffffff;
    border-radius: 20px;
    overflow: hidden;         
`;

export const Header = styled.thead`
background: #333232;
`;

export const Tr = styled.tr`
`;

export const Th = styled.th`
    padding: 16px;
    text-align: left;
    color: #ffffff;
    border-bottom: 1px solid #cdcdcd;
    background: #333232; 

    &:first-child {
        border-top-left-radius: 20px;
    }

    &:last-child {
        border-top-right-radius: 20px;
    }
`;

export const Td = styled.td`
padding: 16px;
color: #484848;
font-weight: bold;
line-height: 115%;
`;

export const Body = styled.tbody`

`;