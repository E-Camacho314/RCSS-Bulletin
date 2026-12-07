import pandas as pd
from pathlib import Path

# Method to Filter out any TOTAL entries if there are already other entries that sum up to the total
def filter(rows):
    if 'TOTAL' in rows['mode'].values:
        return rows.loc[rows['mode'] == 'TOTAL']
    else:
        return rows
    
# Used Later
group_cols = [
    'state',
    'county_name',
    'candidate',
    'year',
    'state_po',
    'county_fips',
    'office',
    'party'
]

# reading the original Data from MIT Election Lab, ensuring FIPS stays as a string
results = pd.read_csv("/Users/erikcamacho/RCSS-Bulletin/main_application/public/data/raw/countypres_2000-2024.csv", dtype={'county_fips': str})

# forcing FIPS to be 5 digits minimum
results['county_fips'] = results['county_fips'].str.zfill(5)

# Filtering the data so that they are grouped by state, county, year mainly
results = results.groupby(['state', 'year', 'county_name', 'office', 'state_po', 'county_fips']).apply(filter)

# Reset Index after the grouby
results = results.reset_index(drop=True)

# Remove the unneeded 'version' column
results = results.drop(columns=['version'])

# Filter out third party candidates and results
results = results.loc[results.party.isin(['DEMOCRAT', 'REPUBLICAN'])]

# Create a separate DataSet for the Democrats
dem_results = results.loc[results.party == 'DEMOCRAT']

# Change candidatevotes to dem_votes and sum them up, and gets the first of the total votes (merging anything seen as a duplicate)
dem_results = dem_results.groupby(group_cols, as_index=False).agg(
    dem_votes=('candidatevotes', 'sum'),
    totalvotes=('totalvotes', 'first')
)

# Drops the party column since we'll have demvotes and demcandidate columns
dem_results = dem_results.drop(columns=['party'])

# renaming the candidate to demcandidate
dem_results = dem_results.rename(columns={'candidate': 'dem_candidate'})

# Same as above but for Republicans
rep_results = results.loc[results.party == 'REPUBLICAN']

rep_results = rep_results.groupby(group_cols, as_index=False).agg(
    rep_votes=('candidatevotes', 'sum'),
    totalvotes=('totalvotes', 'first')
)

rep_results = rep_results.drop(columns=['party'])

rep_results = rep_results.rename(columns={'candidate': 'rep_candidate'})

mcolumns = ['state', 'county_name', 'year', 'state_po', 'county_fips', 'office', 'totalvotes']

# Merge the Dem and Rep results into one DataSet and ensure no duplicates
final_results = pd.merge(dem_results, rep_results, on=mcolumns, validate='one_to_one')

# Add a new column to get the total of the Dem and Rep votes, since the other column includes the third party votes
final_results['total_major_party_votes'] = final_results['dem_votes'] + final_results['rep_votes']

# get the margin between the Dem and Rep votes, + num means a shift to the left and - means a shift to the right (Meant to be used for later visualizations)
final_results['electoral_margin'] = (((final_results['dem_votes'] - final_results['rep_votes']) / final_results['total_major_party_votes'])*100)

# Load everything into a json file for each year for use in the vizualizations
for value, group in final_results.groupby("year"):
    group.to_json(f'/Users/erikcamacho/RCSS-Bulletin/main_application/public/data/processed/county_results_{value}.json', orient='records', lines=False)

pd.set_option('display.max_columns', None)

print("Total records:", len(final_results))

print("Duplicate records:", final_results.duplicated(mcolumns).sum())

print("Missing FIPS:", final_results['county_fips'].isna().sum())

print("Zero major-party votes:", (final_results['total_major_party_votes'] == 0).sum())

print("Missing margins:", final_results['electoral_margin'].isna().sum())

print("Democratic rows:", len(dem_results))
print("Republican rows:", len(rep_results))
print("Merged rows:", len(final_results))

print(final_results.groupby('year')[['dem_votes', 'rep_votes', 'total_major_party_votes']].sum())