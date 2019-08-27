import React from 'react';
import Container from '../../components/Container/Container';
import Button from '../../components/Button/Button';
import MainMenu from '../../components/MainMenu/MainMenu';

const AppView = (props) => {
    return (
        <Container>
            <div className='row'>
                <div className='col'>
                    <MainMenu />
                </div>
                <div className='col mt-3'>
                    <Button>
                        Set query
                    </Button>
                </div>
            </div>

            <hr />

            {props.children}
        </Container>
    );
};

export default AppView;
