export type LinkedInSearchResult = {
  name: string;
  title?: string;
  company?: string;
  location?: string;
  linkedinUrl: string;
  imageUrl?: string;
};

export async function searchLinkedInPeople(_query: string): Promise<LinkedInSearchResult[]> {
  if (!process.env.LINKEDIN_SEARCH_PROVIDER) {
    return [];
  }

  // Official broad LinkedIn people search is not generally available to normal apps.
  // Add an approved LinkedIn partner integration or compliant people-data provider here.
  throw new Error("LinkedIn search provider is configured but not implemented.");
}
