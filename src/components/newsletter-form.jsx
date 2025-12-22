import { Button } from "./button";
import { Input } from "./input";

const NewsletterForm = () => (
    <div className="flex flex-col  gap-4">
        <Input type="email" placeholder="username@mail.com"/>
        <Button title="Submit" />
    </div>
)

export { NewsletterForm };