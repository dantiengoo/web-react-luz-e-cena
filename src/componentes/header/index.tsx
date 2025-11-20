import React from 'react';

import Logo from '../logo';
import HeaderList from './componentes/HeaderList';
import HeaderListItem from './componentes/HeaderListItem';
import HeaderLinks from './componentes/HeaderLinks';
import HeaderFormFilter from './componentes/HeaderFormFilter';
import HeaderActions from './componentes/HeaderActions';

const Header = () => {
    return (
        <header>
            <HeaderList>
                <HeaderListItem>
                    <Logo src='public/logo-e-favicon/Logo.png' />
                </HeaderListItem>
                <HeaderListItem>
                    <HeaderLinks />
                </HeaderListItem>
                <HeaderListItem>
                    <HeaderFormFilter />
                </HeaderListItem>
                <HeaderListItem>
                    <HeaderActions />
                </HeaderListItem>
            </HeaderList>
        </header>
    )
}

export default Header