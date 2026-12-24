import { render, screen } from '@testing-library/react';

import Capabilities from '@/components/Capabilities/Capabilities';
import { TestId, capabilities } from '@/components/Capabilities/constants';

describe('Capabilities component', () => {
  it('shows the Capabilities section in the document', () => {
    render(<Capabilities />);
    expect(screen.getByTestId(TestId.CAPABILITIES_ID)).toBeInTheDocument();
  });

  it('renders every capability pillar', () => {
    render(<Capabilities />);
    expect(screen.getAllByTestId(TestId.CAPABILITY)).toHaveLength(
      capabilities.length,
    );
  });
});
