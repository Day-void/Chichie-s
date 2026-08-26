const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DUMMY_LOCAL_PARTS = new Set([
  "test", "testing", "asdf", "asd", "abc", "abcd", "xxx", "foo", "bar",
  "foobar", "dummy", "fake", "sample", "example", "noreply", "no-reply",
  "admin", "user", "name", "yourname", "someone", "spam", "email",
  "a", "aa", "aaa", "qwerty",
]);

const DUMMY_DOMAINS = new Set([
  "example.com", "test.com", "email.com", "domain.com", "yourdomain.com",
  "mailinator.com", "yopmail.com", "guerrillamail.com", "tempmail.com",
  "10minutemail.com", "throwawaymail.com", "trashmail.com", "fakeinbox.com",
  "sharklasers.com", "getnada.com",
]);

export function isDummyEmail(email) {
  const [localPartRaw, domainRaw] = email.toLowerCase().split("@");
  if (!localPartRaw || !domainRaw) return true;

  const localPart = localPartRaw.replace(/[0-9._+-]/g, "");
  if (DUMMY_LOCAL_PARTS.has(localPart)) return true;

  if (DUMMY_DOMAINS.has(domainRaw)) return true;

  // repeated single character, e.g. "aaaa@..." or "111@..."
  if (/^(.)\1{2,}$/.test(localPartRaw.replace(/[0-9]/g, "a"))) return true;

  // keyboard-mash patterns like "asdfgh", "qwerty123"
  if (/^(asdf|qwer|zxcv|1234|0000)/.test(localPartRaw)) return true;

  return false;
}

export function validateContactForm({ name, email, message }) {
  const errors = {};

  if (!name.trim() || name.trim().length < 2) {
    errors.name = "Enter your full name.";
  }

  if (!email.trim()) {
    errors.email = "Enter an email address.";
  } else if (!EMAIL_FORMAT.test(email.trim())) {
    errors.email = "That doesn't look like a valid email address.";
  } else if (isDummyEmail(email.trim())) {
    errors.email = "Please use a real email address so I can reply.";
  }

  if (!message.trim() || message.trim().length < 10) {
    errors.message = "Say a little more \u2014 at least 10 characters.";
  }

  return errors;
}
