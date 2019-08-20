/* eslint-disable react/prefer-stateless-function */
import React from 'react';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import Button from '../Button/Button';
import Rule from './Rule/Rule';
import NQRule from './NQRule';
import NQGroup from './NQGroup';
import NQObject from './NQObject';
import { updatePredicate, removePredicate } from './services/predicates';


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
                    new NQRule({}),
                ],
            }),
        });
    };

    updateQuery = (query) => {
        this.setState({
            query: new NQGroup({
                ...query,
            }),
        });
    };

    renderRuleContent(itemPredicate) {
        if (itemPredicate instanceof NQObject) {
            return (
                <div
                    className='predicate-object'
                    key={itemPredicate.id}
                >
                    {itemPredicate.predicates
                        .map(item => this.renderPredicate(
                            item,
                            itemPredicate,
                        ))}
                </div>
            );
        }
        return null;
    }

    renderPredicate(itemPredicate, parentPredicate = null) {
        const { onRequestRuleData } = this.props;
        if (itemPredicate instanceof NQGroup) {
            return (
                <div
                    className='predicate-group'
                    key={itemPredicate.id}
                >
                    {itemPredicate.predicates
                        .map(item => this.renderPredicate(
                            item,
                            itemPredicate,
                        ))}
                </div>
            );
        }
        return (
            <Rule
                data={itemPredicate}
                onChange={(item) => {
                    console.log(item);
                    this.updateQuery(updatePredicate(this.state.query, itemPredicate, item));
                }}
                onRequestData={() => {
                    return onRequestRuleData(parentPredicate);
                }}
                key={itemPredicate.id}
            >
                {this.renderRuleContent(itemPredicate)}
            </Rule>
        );
    }

    render() {
        console.log(this.state.query);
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
    onRequestRuleData: PropTypes.func.isRequired,
};

NestedQuery.defaultProps = {
    query: {},
};

export default NestedQuery;
