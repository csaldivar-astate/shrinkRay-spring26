import { Request, Response } from 'express';
import { GetUrlParamsSchema } from '../validators/urlValidator.js';

const urls: ShrinkUrl[] = [
  {
    id: 1,
    shortCode: 'abc123',
    originalUrl: 'https://expressjs.com/en/5x/api.html',
    clicks: 42,
    createdAt: '2025-01-15',
  },
  {
    id: 2,
    shortCode: 'xyz789',
    originalUrl: 'https://zod.dev',
    clicks: 17,
    createdAt: '2025-02-01',
  },
];

const nextId = 3;
console.log(nextId);

function getUrl(req: Request, res: Response): void {
  // Validate the short code in the path param
  const result = GetUrlParamsSchema.safeParse(req.params);

  // if validation failed
  if (!result.success) {
    res.status(400).json({ error: result.error }); //   respond with an error message
    return; //   exit the handler
  }

  const { shortCode } = result.data; // get the shortCode
  const url = urls.find((el) => el.shortCode == shortCode); // search for the url in our array

  if (!url) {
    // if the url was not found
    res.status(404).send(`URL for ${shortCode} not found.`); // respond with 404 error message
    return; // exit the handler
  }

  // if we made it this far then the shortCode was valid and we found a url match
  // so let's redirect the client to the original url
  res.redirect(url.originalUrl);
}

export { getUrl };
