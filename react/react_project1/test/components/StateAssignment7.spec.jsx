import { describe } from "vitest";

describe("StateAssignment7", () => {
    it("should have a test case", () => {
        render(<StateAssignment7 />);
        expect(screen.getByText("Create a textarea with maxLength = 100; as the user keeps typing, count and display how many words and how many characters are typed and  also display remaining characters.")).toBeInTheDocument();
        expect(screen.getByRole("textbox")).toBeInTheDocument();
    });
});