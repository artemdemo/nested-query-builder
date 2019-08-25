/* eslint-disable react/prefer-stateless-function */
import React from 'react';
import PropTypes from 'prop-types';
import Button from '../Button/Button';
import Rule from './Rule/Rule';
import Group from './Group/Group';
import Object from './Object/Object';
import NQRule from './NQRule';
import NQGroup from './NQGroup';
import NQObject from './NQObject';
import NQAtom from './NQAtom';
import Atom from './Atom/Atom';
import { updatePredicate, removePredicate, addToParent } from './services/predicates';

class NestedQuery extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            query: new NQGroup({}),
        };
    }

    onAddRule = (parent) => {
        const newPredicate = addToParent(
            parent,
            new NQRule({}),
        );
        if (newPredicate) {
            this.setState({
                query: updatePredicate(
                    this.state.query,
                    parent,
                    newPredicate,
                ),
            });
        }
    };

    onAddGroup = (parent) => {
        const newPredicate = addToParent(
            parent,
            new NQGroup({
                predicates: [
                    new NQRule({}),
                ],
            }),
        );
        if (newPredicate) {
            this.setState({
                query: updatePredicate(
                    this.state.query,
                    parent,
                    newPredicate,
                ),
            });
        }
    };

    onDelete = (predicate) => {
        this.setState({
            query: removePredicate(this.state.query, predicate),
        });
    };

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

    renderRuleContent(itemPredicate, level) {
        if (itemPredicate instanceof NQObject) {
            return (
                <Object key={itemPredicate.$id}>
                    {this.renderPredicate(
                        itemPredicate.predicate,
                        itemPredicate,
                        itemPredicate.predicate,
                        level,
                    )}
                </Object>
            );
        }
        if (itemPredicate instanceof NQAtom) {
            return (
                <Atom
                    data={itemPredicate}
                    key={itemPredicate.$id}
                />
            );
        }
        return null;
    }

    /**
     * Render predicate
     * @param itemPredicate {object} - predicate to render
     * @param parentPredicate {object} - parent predicate (object or group). Will be used to fetch data
     * @param parentGroup {object} - parent group. Siblings will be added there
     * @param level {number}
     * @return {*}
     */
    renderPredicate(itemPredicate, parentPredicate = null, parentGroup = null, level = 0) {
        const { onRequestRuleData } = this.props;
        const ruleEl = (
            <Rule
                data={itemPredicate}
                parent={parentPredicate}
                parentGroup={parentGroup}
                onAddRule={this.onAddRule}
                onAddGroup={this.onAddGroup}
                onDelete={this.onDelete}
                onChange={(item) => {
                    this.updateQuery(updatePredicate(this.state.query, itemPredicate, item));
                }}
                onRequestData={(parent) => {
                    return onRequestRuleData(parent);
                }}
                level={level}
                key={itemPredicate.$id}
            >
                {this.renderRuleContent(itemPredicate, level)}
            </Rule>
        );
        if (itemPredicate instanceof NQGroup) {
            return (
                <Group
                    data={itemPredicate}
                    key={itemPredicate.$id}
                >
                    {itemPredicate.predicates
                        .map(item => this.renderPredicate(
                            item,
                            parentPredicate instanceof NQObject ? parentPredicate : itemPredicate,
                            itemPredicate,
                            level + 1,
                        ))}
                </Group>
            );
        }
        return ruleEl;
    }

    render() {
        return (
            <div>
                {this.renderPredicate(
                    this.state.query,
                    null,
                    null,
                    -1,
                )}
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
