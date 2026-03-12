

import {
  TextInput,
  Textarea,
  Button,
  Container,
  Title,
  Stack,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const form = useForm({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },

    validate: (values) => {
      const result = schema.safeParse(values);

      if (result.success) return {};

      const errors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        errors[field] = issue.message;
      });

      return errors;
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log("Form submitted:", values);

    notifications.show({
      title: "Message sent 🎉",
      message: "We will get back to you shortly.",
      color: "green",
    });

    form.reset();
  };

  return (
    <Container size="sm">
      <Title mb="lg">Contact Us</Title>

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label="Name"
            placeholder="Your name"
            {...form.getInputProps("name")}
          />

          <TextInput
            label="Email"
            placeholder="Your email"
            {...form.getInputProps("email")}
          />

          <Textarea
            label="Message"
            placeholder="Your message"
            minRows={4}
            {...form.getInputProps("message")}
          />

          <Button type="submit">Send Message</Button>
        </Stack>
      </form>
    </Container>
  );
}