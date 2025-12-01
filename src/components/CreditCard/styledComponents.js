import styled from 'styled-components'

export const MainContainer = styled.div`
  display: flex;
  height: 100vh;
  font-family: 'Roboto';
  background-color: #ffffff;
`

export const LeftContainer = styled.div`
  width: 50%;
  background-color: #3b4b69;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 40px;
`

export const Title = styled.h1`
  color: #ffffff;
  font-size: 26px;
  font-weight: bold;
`

export const Underline = styled.div`
  width: 80px;
  height: 4px;
  background-color: #ffd773;
  margin-top: 4px;
  border-radius: 2px;
`

export const CardView = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  background-size: cover;
  width: 370px;
  height: 220px;
  border-radius: 16px;
  margin-top: 60px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 20px;
  color: #d3d9e0;
`

export const NumberText = styled.p`
  font-size: 22px;
  margin-top: 40px;
  font-weight: bold;
  letter-spacing: 2px;
  font-family: 'Roboto';
`

export const NameLabel = styled.p`
  font-size: 12px;
  margin-top: 10px;
  color: #d3d9e0;
`

export const NameText = styled.p`
  font-size: 18px;
  margin-top: 5px;
`

export const FormCard = styled.div`
  width: 35%;
  margin: auto;
  padding: 30px;
  border-radius: 14px;
  background: #ffffff;
  box-shadow: 0px 4px 18px rgba(0, 0, 0, 0.1);
  text-align: center;
`

export const FormTitle = styled.h2`
  color: #475569;
  margin-bottom: 20px;
`

export const Input = styled.input`
  width: 100%;
  font-size: 16px;
  padding: 12px;
  margin-bottom: 16px;
  border-radius: 6px;
  border: 1px solid #c3cad9;
  outline: none;
  color: #344e7a;
`
