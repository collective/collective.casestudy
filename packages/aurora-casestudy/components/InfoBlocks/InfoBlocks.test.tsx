import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ORGANIZATION, PROVIDER } from '../../.storybook/fixtures';
import InfoBox from '../InfoBox/InfoBox';
import TermList from '../TermList/TermList';
import AddressInfo from './AddressInfo';
import ContactInfo from './ContactInfo';
import CountryInfo from './CountryInfo';
import IndustryInfo from './IndustryInfo';
import ServicesInfo from './ServicesInfo';
import SinceInfo from './SinceInfo';

describe('InfoBox', () => {
  it('names its box, heading and wrapper', () => {
    const { container } = render(
      <InfoBox name="usages" title="Usage" className="extra">
        Intranet
      </InfoBox>,
    );
    const box = container.firstElementChild!;
    expect(box).toHaveClass('info-box', 'usages', 'usages-info', 'extra');
    expect(screen.getByRole('heading', { name: 'Usage' })).toHaveClass(
      'usagesTitle',
    );
    expect(box.querySelector('p.usagesWrapper')).toHaveTextContent('Intranet');
  });
});

describe('AddressInfo', () => {
  it('shows each part of the address', () => {
    const { container } = render(<AddressInfo content={ORGANIZATION} />);
    expect(screen.getByText('1 Plone Street')).toHaveClass('address');
    expect(screen.getByText('Wilmington')).toHaveClass('city');
    expect(container.querySelector('.country.US')).toHaveTextContent(
      'United States',
    );
  });

  it('renders nothing without an address', () => {
    const { container } = render(<AddressInfo content={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('ContactInfo', () => {
  it('links the e-mail', () => {
    render(<ContactInfo content={ORGANIZATION} />);
    expect(
      screen.getByRole('link', { name: 'board@plone.org' }),
    ).toHaveAttribute('href', 'mailto:board@plone.org');
    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
  });

  it('renders nothing without a contact', () => {
    const { container } = render(<ContactInfo content={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('CountryInfo and IndustryInfo', () => {
  it('show the term title, or its token', () => {
    render(
      <>
        <CountryInfo content={{ country: { token: 'BR' } }} />
        <IndustryInfo
          content={{ industry: { token: 'ngo', title: 'Non-profit' } }}
        />
      </>,
    );
    expect(
      screen.getByRole('heading', { name: 'Country' }),
    ).toBeInTheDocument();
    expect(screen.getByText('BR')).toHaveClass('countryLine');
    expect(screen.getByText('Non-profit')).toHaveClass('industry', 'ngo');
  });

  it('render nothing without a term', () => {
    const { container } = render(
      <>
        <CountryInfo content={{ country: null }} />
        <IndustryInfo content={{}} />
      </>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe('ServicesInfo', () => {
  it('lists the services', () => {
    render(<ServicesInfo content={PROVIDER} />);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(['Development', 'Hosting', 'Training']);
  });

  it('renders nothing without services', () => {
    const { container } = render(<ServicesInfo content={{ services: [] }} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('SinceInfo', () => {
  it('shows the year', () => {
    render(<SinceInfo content={{ start: '2023-10-01' }} format="year" />);
    expect(screen.getByText('2023')).toHaveAttribute('dateTime', '2023-10-01');
  });

  it('shows the whole date in the language of the page', () => {
    render(<SinceInfo content={{ start: '2023-10-01' }} format="date" />);
    expect(screen.getByText('October 1, 2023')).toBeInTheDocument();
  });

  it('renders nothing without a date', () => {
    const { container } = render(
      <SinceInfo content={{ start: null }} format="year" />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe('TermList', () => {
  it('joins the terms with commas', () => {
    const { container } = render(
      <TermList
        terms={[
          { token: 'a', title: 'Intranet' },
          { token: 'b', title: 'Website' },
        ]}
      />,
    );
    expect(container).toHaveTextContent('Intranet, Website');
  });
});
