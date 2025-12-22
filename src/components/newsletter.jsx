import { NewsletterForm } from "./newsletter-form";

const Newsletter = () => (
    <div className="border p-6 flex flex-col gap-6">
        <h3 className="text-xl ">Newsletter</h3>
        <p className="text-lg ">Subscribe to recieve new post notifications, and updates on your favorite topics.</p>
        <NewsletterForm />
    </div> 
);

export { Newsletter };