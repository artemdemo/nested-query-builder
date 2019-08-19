/* eslint-disable react/prefer-stateless-function */
import React from 'react';
import PropTypes from 'prop-types';
import Button from '../Button/Button';
import Rule from './Rule/Rule';
import NQRule from './NQRule';
import NQGroup from './NQGroup';
import { predicateTypes } from './constants';

class NestedQuery extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            query: new NQGroup({}),
        };
    }

    addRule = () => {
        this.setState({
            query: new NQGroup({
                ...this.state.query,
                predicates: [
                    ...this.state.query.predicates,
                    new NQRule(),
                ],
            }),
        });
    };

    renderPredicate(itemPredicate, index) {
        if (itemPredicate instanceof NQGroup) {
            return (
                <div className='predicate-group'>
                    {itemPredicate.predicates
                        .map((item, subIndex) => this.renderPredicate(item, `${index}-${subIndex}`))}
                </div>
            );
        } else if (itemPredicate.predicate_type === predicateTypes.OBJECT) {
            return (
                <div className='predicate-object'>
                    {itemPredicate.predicates
                        .map((item, subIndex) => this.renderPredicate(item, `${index}-${subIndex}`))}
                </div>
            );
        }
        return (
            <Rule data={itemPredicate} />
        );
    }

    render() {
        return (
            <div>
                {this.renderPredicate(this.state.query, 'root')}
                <Button
                    onClick={this.addRule}
                >
                    Add Rule
                </Button>
            </div>
        );
    }
}

NestedQuery.propTypes = {
    query: PropTypes.shape({}),
};

NestedQuery.defaultProps = {
    query: {},
};

export default NestedQuery;
