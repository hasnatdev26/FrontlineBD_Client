const WhatsAppFloat = () => (
    <a
        href="https://wa.me/4917621496590"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
        className="whatsapp-bounce whatsapp-float-shell fixed bottom-[70px] right-3 z-[9998] flex h-[88px] w-[88px] items-center justify-center rounded-full text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E] md:bottom-5 md:right-5"
    >
        <span className="whatsapp-float-core flex h-[62px] w-[62px] items-center justify-center rounded-full bg-[#18B779] shadow-md">
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className="h-9 w-9">
            <path d="M16.01 3C8.84 3 3.01 8.82 3.01 15.99c0 2.29.6 4.53 1.75 6.5L3 29l6.67-1.75a12.94 12.94 0 0 0 6.33 1.65h.01C23.18 28.9 29 23.08 29 15.91 29 8.76 23.17 3 16.01 3Zm0 23.7h-.01c-1.96 0-3.89-.53-5.57-1.54l-.4-.24-3.96 1.04 1.06-3.86-.26-.4a10.7 10.7 0 0 1-1.65-5.71C5.22 10.04 10.06 5.2 16.01 5.2c2.88 0 5.58 1.12 7.61 3.15a10.7 10.7 0 0 1 3.16 7.6c0 5.96-4.84 10.75-10.77 10.75Zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.15-.15.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55l-.62-.01c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.35c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.55 1.87.7.79.25 1.5.21 2.06.13.63-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.3-.21-.62-.37Z" />
        </svg>
        </span>
        <span className="whatsapp-float-badge absolute right-[3px] top-[3px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#F20D22] text-sm font-bold leading-none shadow-sm" aria-hidden="true">1</span>
    </a>
);

export default WhatsAppFloat;
