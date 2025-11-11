import type { MealDetails } from "../types";
import {
  Heading,
  ModalBody,
  ModalCloseButton,
  ModalHeader,
  Image,
  Text,
  OrderedList,
  ListItem,
} from "@chakra-ui/react";

type Props = {
  data: MealDetails;
};

const joinIngredients = (data: MealDetails) => {
  let ingredients = [];
  for (let index = 1; index <= 20; index++) {
    const ingredient = data[`strIngredient${index}`];
    const measure = data[`strMeasure${index}`];
    if (ingredient !== "") {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }
  return ingredients;
};

export default function RecipeModalContent({ data }: Props) {
  const ingredients = joinIngredients(data);
  console.log(ingredients);

  return (
    <>
      <ModalHeader>{data?.strMeal}</ModalHeader>
      <ModalCloseButton />
      <ModalBody>
        <Image
          alt={data.strMeal}
          width="100%"
          borderRadius="lg"
          src={data.strMealThumb}
        />
        <Heading mt={4} mb={4} size="md"></Heading>
        <OrderedList>
          {ingredients.map((ingredient) => (
            <ListItem key={ingredient}>{ingredient}</ListItem>
          ))}
        </OrderedList>
        <Text>{data.strInstructions}</Text>
      </ModalBody>
    </>
  );
}
