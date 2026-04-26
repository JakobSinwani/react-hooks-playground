import { useForm, type SubmitHandler, useWatch } from "react-hook-form";
import { useState } from "react";
import { Text, Input, VStack } from "@chakra-ui/react";
import { Card, Button, CodeBlock, DemoSection, SectionLabel, Hint, HStack } from "../components/ui";

interface SignupForm {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "admin" | "user" | "viewer";
  agree: boolean;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <Text fontSize="xs" color="red.500">{message}</Text>;
}

function SignupFormDemo() {
  const [submitted, setSubmitted] = useState<Partial<SignupForm> | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors, isSubmitting, isDirty, touchedFields },
    reset,
  } = useForm<SignupForm>({ defaultValues: { role: "user", agree: false } });

  const password = watch("password");
  const role = useWatch({ control, name: "role" });

  const onSubmit: SubmitHandler<SignupForm> = async (data) => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted({ username: data.username, email: data.email, role: data.role });
    reset();
  };

  if (submitted) {
    return (
      <Card>
        <Text fontWeight="semibold" color="green.600">Submitted!</Text>
        <Text as="pre" fontSize="xs" fontFamily="mono" bg={{ base: "gray.50", _dark: "gray.900" }} p={2} borderRadius="md">
          {JSON.stringify(submitted, null, 2)}
        </Text>
        <Button variant="outline" w="fit-content" onClick={() => setSubmitted(null)}>Try again</Button>
      </Card>
    );
  }

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <VStack align="stretch" gap={3}>

          {/* Username */}
          <VStack align="stretch" gap={1}>
            <HStack justify="space-between">
              <Text fontSize="sm" fontWeight="medium">Username</Text>
              {touchedFields.username && !errors.username && (
                <Text fontSize="xs" color="green.500">✓</Text>
              )}
            </HStack>
            <Input
              size="sm"
              placeholder="alice"
              {...register("username", {
                required: "Username is required",
                minLength: { value: 3, message: "Min 3 characters" },
              })}
            />
            <FieldError message={errors.username?.message} />
          </VStack>

          {/* Email */}
          <VStack align="stretch" gap={1}>
            <Text fontSize="sm" fontWeight="medium">Email</Text>
            <Input
              size="sm"
              type="email"
              placeholder="alice@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" },
              })}
            />
            <FieldError message={errors.email?.message} />
          </VStack>

          {/* Password */}
          <VStack align="stretch" gap={1}>
            <Text fontSize="sm" fontWeight="medium">Password</Text>
            <Input
              size="sm"
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Min 6 characters" },
              })}
            />
            <FieldError message={errors.password?.message} />
          </VStack>

          {/* Confirm */}
          <VStack align="stretch" gap={1}>
            <Text fontSize="sm" fontWeight="medium">Confirm Password</Text>
            <Input
              size="sm"
              type="password"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (v) => v === password || "Passwords do not match",
              })}
            />
            <FieldError message={errors.confirmPassword?.message} />
          </VStack>

          {/* Role */}
          <VStack align="stretch" gap={1}>
            <Text fontSize="sm" fontWeight="medium">
              Role <Text as="span" fontSize="xs" color="fg.muted">(current: {role})</Text>
            </Text>
            <select
              {...register("role")}
              style={{
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid var(--chakra-colors-border)",
                background: "transparent",
                fontSize: 14,
              }}
            >
              <option value="viewer">Viewer</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </VStack>

          {/* Checkbox */}
          <VStack align="stretch" gap={1}>
            <HStack gap={2} alignItems="center">
              <input
                type="checkbox"
                id="agree"
                {...register("agree", { required: "You must agree to continue" })}
                style={{ width: 16, height: 16 }}
              />
              <label htmlFor="agree" style={{ fontSize: 14 }}>I agree to the terms</label>
            </HStack>
            <FieldError message={errors.agree?.message} />
          </VStack>

          <HStack>
            <Button type="submit" variant="solid" colorPalette="purple" disabled={isSubmitting}>
              {isSubmitting ? "Submitting…" : "Sign up"}
            </Button>
            <Button type="button" variant="outline" disabled={!isDirty} onClick={() => reset()}>
              Reset
            </Button>
          </HStack>

          <Hint>
            isDirty={String(isDirty)} | errors: {Object.keys(errors).join(", ") || "none"}
          </Hint>
        </VStack>
      </form>
    </Card>
  );
}

export function ReactHookFormDemo() {
  return (
    <DemoSection
      title="React Hook Form"
      color="#f43f5e"
      description={
        <>
          React Hook Form uses <strong>uncontrolled inputs</strong> — no <code>useState</code>{" "}
          per field, no re-render on every keystroke. Validation, error messages, and
          submission state are all declarative.
        </>
      }
    >
      <SectionLabel>Full signup form</SectionLabel>
      <SignupFormDemo />
      <CodeBlock>{`const { register, handleSubmit, watch, formState: { errors } } =
  useForm<FormData>();

// Spreads ref, name, onChange, onBlur onto the input
<input {...register("email", {
  required: "Email is required",
  pattern: { value: /.../, message: "Invalid email" },
})} />

// Cross-field validation
const password = watch("password");
{...register("confirm", {
  validate: v => v === password || "Passwords do not match"
})}

// handleSubmit only fires when ALL validation passes
<form onSubmit={handleSubmit(onSubmit)}>`}</CodeBlock>
    </DemoSection>
  );
}
