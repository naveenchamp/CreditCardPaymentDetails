import {useState} from 'react'
import {
  MainContainer,
  LeftContainer,
  Title,
  Underline,
  CardView,
  NumberText,
  NameLabel,
  NameText,
  FormCard,
  FormTitle,
  Input,
} from './styledComponents'

const CreditCard = () => {
  const [number, setNumber] = useState('')
  const [name, setName] = useState('')

  const onChangeNumber = event => setNumber(event.target.value)
  const onChangeName = event => setName(event.target.value)

  return (
    <MainContainer>
      <LeftContainer>
        <Title>CREDIT CARD</Title>
        <Underline />
        <CardView data-testid="creditCard">
          <NumberText>{number}</NumberText>
          <NameLabel>CARDHOLDER NAME</NameLabel>
          <NameText>{name.toUpperCase()}</NameText>
        </CardView>
      </LeftContainer>

      <FormCard>
        <FormTitle>Payment Method</FormTitle>
        <Input
          type="text"
          placeholder="Card Number"
          value={number}
          onChange={onChangeNumber}
        />
        <Input
          type="text"
          placeholder="Cardholder Name"
          value={name}
          onChange={onChangeName}
        />
      </FormCard>
    </MainContainer>
  )
}

export default CreditCard
